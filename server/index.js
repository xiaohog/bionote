/**
 * bionote 简历 PDF 渲染服务
 *
 * 架构：常驻 headless Chromium（版本锁定）渲染线上简历页 + 打印分页手术 + page.pdf，
 * 输出与用户浏览器完全无关（Safari/Firefox/Chrome 一致），named page「纸到蓝条为止」可控。
 *
 * 环境变量：
 *   PORT            监听端口（默认 3990）
 *   RESUME_BASE     简历页地址基（默认 https://bionote.vercel.app）
 *   CHROME_PATH     Chromium/Chrome 可执行文件路径（默认 /usr/bin/chromium）
 *   CHROME_PROXY    可选，Chromium 代理（如 192.168.3.38:6666，本机联调用）
 *   MAX_RENDER_MS   单次渲染超时（默认 90000）
 *
 * 接口：
 *   GET /pdf?lang=zh|en   → application/pdf（流）
 *   GET /health           → { ok: true, browser: true }
 */
const express = require("express")
const puppeteer = require("puppeteer-core")

const PORT = Number(process.env.PORT || 3990)
const RESUME_BASE = process.env.RESUME_BASE || "https://bionote.vercel.app"
const CHROME_PATH = process.env.CHROME_PATH || "/usr/bin/chromium"
const CHROME_PROXY = process.env.CHROME_PROXY || ""
const MAX_RENDER_MS = Number(process.env.MAX_RENDER_MS || 90000)

const LANGS = { zh: "王欣鸿-前端简历-中文", en: "WangXinhong-Resume-EN" }

/** 打印 CSS：宽度锁 794（与 @page 纸宽一致）+ @page A4 margin 0 + 背景色强制 */
const PRINT_CSS = `
    @page { size: A4; margin: 0; }
    html, body { width: 794px; margin: 0; }
    [data-resume-page] { width: 794px !important; max-width: 794px !important; }
    * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }
`

/**
 * 分页手术（在页面上下文执行，自包含函数）：
 * 内容按实测高度装箱进固定 297mm 页块（break-after: page 强制分页）；
 * 末页 = named page（动态页高 = 内容尾 + 蓝块 120 + 余量），纸到蓝条为止；
 * 蓝条流内紧跟内容尾。返回 namedH（末页 named page 的 CSS 高度）。
 * 装箱保守化（margin 相加 + SAFETY 余量，宁多留白不切坏块）；
 * 防孤盒：named page 内容 < 160px 时从上一页匀入内容块。
 */
const RESUME_PAGINATE_FN = function __resumePaginate() {
  const A4H = 1122.5197 // A4 297mm → CSS px
  const STRIP = 120
  const ML = 33
  const MR = 18
  const UNIT_MAX = 980
  const MIN_NAMED = 160
  const SAFETY = 8
  const node = document.querySelector("[data-resume-page]")
  if (!node) return 0

  const collectUnits = (parent, acc) => {
    for (const child of Array.from(parent.children)) {
      if (
        child.classList.contains("resume__footer--screen") ||
        child.classList.contains("resume__img--photo") ||
        (child.tagName === "HEADER" && child.classList.contains("bg-resume-blue"))
      )
        continue
      const h = child.getBoundingClientRect().height
      if (h > UNIT_MAX && child.children.length > 0) collectUnits(child, acc)
      else acc.push(child)
    }
  }
  const banner = node.querySelector("header.bg-resume-blue")
  const photo = node.querySelector(".resume__img--photo")
  const units = []
  collectUnits(node, units)
  // 标题不孤行
  const glued = []
  for (let i = 0; i < units.length; i++) {
    const u = units[i]
    if (u.classList.contains("resume__title") && i + 1 < units.length) {
      glued.push(u, units[i + 1])
      i += 1
    } else {
      glued.push(u)
    }
  }

  // 测量：单元迁入正文宽（743px）测量容器，按真实宽度实测外高
  const measure = document.createElement("div")
  measure.style.cssText = "width:743px;"
  for (const u of glued) measure.appendChild(u)
  node.appendChild(measure)

  const outerH = (el) => {
    const s = getComputedStyle(el)
    return (
      el.getBoundingClientRect().height +
      parseFloat(s.marginTop || "0") +
      parseFloat(s.marginBottom || "0")
    )
  }
  const CAP_P1 = A4H - STRIP
  const CAP_MID = A4H
  const CAP_LAST_CONTENT = A4H - STRIP
  const packed = [{ units: [], cap: CAP_P1 }]
  let used = 0
  for (let i = 0; i < glued.length; i++) {
    const u = glued[i]
    const h = outerH(u)
    const isTitle = u.classList.contains("resume__title")
    const groupH = isTitle && i + 1 < glued.length ? h + outerH(glued[i + 1]) : h
    let page = packed[packed.length - 1]
    if (used + groupH > page.cap - SAFETY && page.units.length > 0) {
      page = { units: [], cap: CAP_MID }
      packed.push(page)
      used = 0
    }
    page.units.push(u)
    used += h
  }
  // 末页蓝块预留：超出时尾部单元整体移入 named page（保持顺序，有界循环）
  {
    const last = packed[packed.length - 1]
    const moved = []
    let guard = 0
    while (
      guard++ < 30 &&
      last.units.length > 1 &&
      last.units.reduce((a, u) => a + outerH(u), 0) > CAP_LAST_CONTENT - SAFETY
    ) {
      moved.unshift(last.units.pop())
    }
    if (moved.length) {
      const movedH = moved.reduce((a, u) => a + outerH(u), 0)
      packed.push({ units: moved, cap: movedH + STRIP })
    }
  }
  // 防孤盒：named page 内容 < MIN_NAMED 时从上一页匀入（有界、不超容量）
  {
    let guard = 0
    while (guard++ < 10 && packed.length > 2) {
      const named = packed[packed.length - 1]
      const prev = packed[packed.length - 2]
      const namedUsed = named.units.reduce((a, u) => a + outerH(u), 0)
      if (namedUsed >= MIN_NAMED || prev.units.length <= 1) break
      const next = prev.units[prev.units.length - 1]
      const nextH = outerH(next)
      if (namedUsed + nextH > CAP_LAST_CONTENT - SAFETY) break
      named.units.unshift(prev.units.pop())
    }
  }

  // 重建：前 N-1 页 = 固定 297mm 页块（break-after: page）；末页 = named page 动态页高
  const lastPage = packed[packed.length - 1]
  const lastUsed = lastPage.units.reduce((a, u) => a + outerH(u), 0)
  const namedH = Math.ceil(lastUsed + STRIP + 1) // 1px 余量在容器内，白对白不可见
  node.innerHTML = ""
  const injectStyle = (css) => {
    const s = document.createElement("style")
    s.textContent = css
    document.head.appendChild(s)
  }
  if (packed.length > 1) {
    injectStyle(`@page lastpage { size: 794px ${namedH}px; margin: 0; }`)
  }
  packed.forEach((page, idx) => {
    const isLast = idx === packed.length - 1
    const isP1 = idx === 0
    const pd = document.createElement("div")
    if (isLast && packed.length > 1) {
      pd.style.cssText = `height:${namedH}px;page:lastpage;position:relative;box-sizing:border-box;`
      if (isP1 && photo) pd.appendChild(photo)
      if (isP1 && banner) pd.appendChild(banner)
      const wrap = document.createElement("div")
      wrap.style.cssText = `margin-left:${ML}px;margin-right:${MR}px;height:${namedH - STRIP}px;overflow:hidden;`
      for (const u of page.units) wrap.appendChild(u)
      pd.appendChild(wrap)
      const strip = document.createElement("div")
      strip.style.cssText = `width:100%;height:${STRIP}px;background:#86abbe;`
      pd.appendChild(strip)
    } else {
      pd.style.cssText =
        "height:297mm;position:relative;overflow:hidden;box-sizing:border-box;" +
        (isLast ? "" : "break-after:page;page-break-after:always;")
      if (isP1 && photo) pd.appendChild(photo)
      if (isP1 && banner) pd.appendChild(banner)
      const wrap = document.createElement("div")
      const reserve = isP1 ? STRIP : 0
      wrap.style.cssText = `margin-left:${ML}px;margin-right:${MR}px;height:calc(297mm - ${reserve}px);overflow:hidden;`
      for (const u of page.units) wrap.appendChild(u)
      pd.appendChild(wrap)
    }
    node.appendChild(pd)
  })
  return { namedH, pages: packed.length }
}.toString()

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

let browser = null
let browserStarting = null
let renderQueue = Promise.resolve()

async function ensureBrowser() {
  if (browser && browser.connected) return browser
  if (browserStarting) return browserStarting
  browserStarting = (async () => {
    const args = ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--font-render-hinting=none"]
    if (CHROME_PROXY) args.push(`--proxy-server=${CHROME_PROXY}`)
    browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: "new",
      args,
    })
    browser.on("disconnected", () => {
      browser = null
    })
    return browser
  })()
  try {
    const b = await browserStarting
    return b
  } finally {
    browserStarting = null
  }
}

async function renderPdf(lang) {
  const b = await ensureBrowser()
  const page = await b.newPage()
  try {
    await page.setViewport({ width: 1280, height: 900 })
    await page.emulateMediaType("print")
    page.on("console", (m) => console.log(`[page:${lang}] ${m.type()} ${m.text().slice(0, 300)}`))
    page.on("pageerror", (e) => console.log(`[page:${lang}] PAGEERROR ${String(e).slice(0, 300)}`))
    await page.goto(`${RESUME_BASE}/${lang}/resume`, {
      waitUntil: "networkidle0",
      timeout: Math.max(MAX_RENDER_MS, 60000),
    })
    await wait(500) // 字体/图片稳定
    await page.addStyleTag({ content: PRINT_CSS })
    const nodeInfo = await page.evaluate(() => {
      const n = document.querySelector("[data-resume-page]")
      return n ? { found: true, kids: n.children.length, h: Math.round(n.getBoundingClientRect().height) } : { found: false }
    })
    console.log(`[pdf-service:${lang}] node before surgery:`, JSON.stringify(nodeInfo))
    const surgery = await page.evaluate(`(${RESUME_PAGINATE_FN})()`)
    const namedH = surgery.namedH
    const expectedPages = surgery.pages
    console.log(`[pdf-service:${lang}] surgery:`, JSON.stringify(surgery))
    const afterInfo = await page.evaluate(() => {
      const n = document.querySelector("[data-resume-page]")
      return {
        blocks: n ? Array.from(n.children).filter(c => (c.style || {}).cssText && c.style.cssText.includes("297mm")).length : -1,
        h: n ? Math.round(n.getBoundingClientRect().height) : -1,
        strip: n ? !!Array.from(n.querySelectorAll("div")).find(d => d.style.background && d.style.background.includes("134, 171, 190")) : false,
      }
    })
    console.log(`[pdf-service:${lang}] node after surgery:`, JSON.stringify(afterInfo))
    if (namedH > 0) {
      await page.addStyleTag({
        content: `@page lastpage { size: 794px ${namedH}px; margin: 0; }`,
      })
    }
    let pdf = await page.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      timeout: MAX_RENDER_MS,
    })
    // Chrome named page 末页 quirk：文档结束于自定义页高时可能补一张默认尺寸空白页
    // → pdf-lib 确定性后处理：删除 named page 之后的尾随页
    if (expectedPages && pdf.length) {
      const PDFDocument = require("pdf-lib").PDFDocument
      const doc = await PDFDocument.load(pdf)
      while (doc.getPageCount() > expectedPages) {
        doc.removePage(doc.getPageCount() - 1)
      }
      pdf = Buffer.from(await doc.save())
    }
    return pdf
  } finally {
    await page.close().catch(() => {})
  }
}

function enqueueRender(lang) {
  const task = async () => {
    const pdf = await Promise.race([
      renderPdf(lang),
      wait(MAX_RENDER_MS).then(() => {
        throw new Error("render timeout")
      }),
    ])
    return pdf
  }
  const run = renderQueue.then(task, task)
  renderQueue = run.then(() => undefined, () => undefined)
  return run
}

const app = express()
app.disable("x-powered-by")

app.get("/health", async (_req, res) => {
  let browserOk = false
  try {
    await ensureBrowser()
    browserOk = !!(browser && browser.connected)
  } catch (e) {
    browserOk = false
  }
  res.status(200).json({ ok: true, browser: browserOk })
})

app.get("/pdf", async (req, res) => {
  const lang = req.query.lang === "en" ? "en" : req.query.lang === "zh" ? "zh" : null
  if (!lang) {
    res.status(400).json({ error: "lang must be zh or en" })
    return
  }
  const filename = LANGS[lang] + ".pdf"
  try {
    const pdf = await enqueueRender(lang)
    res.setHeader("Content-Type", "application/pdf")
    res.setHeader("Content-Disposition", `attachment; filename="resume-${lang}.pdf"; filename*=UTF-8''${encodeURIComponent(filename)}`)
    res.setHeader("Cache-Control", "no-store")
    res.status(200).send(pdf)
  } catch (e) {
    console.error(`[pdf] render failed (${lang}):`, String(e).slice(0, 300))
    res.status(503).json({ error: "render failed" })
  }
})

;(async () => {
  try {
    await ensureBrowser()
    console.log("[pdf-service] chromium ready")
  } catch (e) {
    console.error("[pdf-service] chromium launch failed (will retry on demand):", String(e).slice(0, 200))
  }
  app.listen(PORT, () => {
    console.log(`[pdf-service] listening on :${PORT}, resume base ${RESUME_BASE}`)
  })
})()
