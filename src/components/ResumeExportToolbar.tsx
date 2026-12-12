import { useEffect, useRef, useState } from "react"
import { useReactToPrint } from "react-to-print"
import { useRouter } from "next/router"
import { Trans } from "@lingui/macro"
import type { RefObject } from "react"

type ResumeLocale = "zh" | "en"

/** 导出 PDF 的默认文件名（浏览器打印对话框取 iframe 文档标题作为文件名） */
const EXPORT_FILE_TITLES: Record<ResumeLocale, string> = {
  zh: "王欣鸿-前端简历-中文",
  en: "WangXinhong-Resume-EN",
}

/** 对侧语言页面路径（同源静态页，供隐藏 iframe 预载） */
const RESUME_PATHS: Record<ResumeLocale, string> = {
  zh: "/zh/resume",
  en: "/en/resume",
}

/** 打印窗口页样式：A4 纸、页边距清零、背景色强制打印 */
const PRINT_PAGE_STYLE = `
    @page {
        size: A4;
        margin: 0;
    }
    /* 打印布局宽度锁定 794px：打印 iframe 宽度跟随主窗口视口（可能很窄），
       不锁定的话整份文档（含末页蓝块）会按视口宽度重排，导致蓝条/内容不满幅 */
    html, body {
        width: 794px;
        margin: 0;
    }
    [data-resume-page] {
        width: 794px !important;
        max-width: 794px !important;
    }
    @media print {
        body {
            color-adjust: exact;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
        }
    }
`

const A4_HEIGHT_PX = (297 * 96) / 25.4 // A4 纸高 297mm → CSS px（与 Chrome 分页一致）
const BLUE_BLOCK_H = 120 // 页底蓝色通栏块高度（主人拍板：与顶部横幅同高同色，仅末页）
// 左右边距：参考 2026 模板 PIL 实测（左 ≈33px / 右 ≈18px），仅正文内容区留边，横幅与蓝块通栏
const M_LEFT = 33
const M_RIGHT = 18
const CONTENT_W = 794 - M_LEFT - M_RIGHT // 正文内容区宽 743px
// 单元下钻阈值：保证任一单元 + 末页蓝块必能放入一页（980 + 120 ≤ 1122.52 - 2）
const UNIT_MAX_H = 980

function printFnOf(
  zhPrint: ReturnType<typeof useReactToPrint>,
  enPrint: ReturnType<typeof useReactToPrint>,
  locale: ResumeLocale,
) {
  return locale === "zh" ? zhPrint : enPrint
}

/**
 * 打印导出：named page 末页方案（主人拍板方案一，跨环境加固版）。
 *
 * 分页手术：内容按实测高度装箱进固定 297mm 页块（break-after: page 强制分页）；
 * 末页 = named page（@page lastpage 动态页高 = 内容尾实测 + 蓝块 120 + 余量），
 * 纸到蓝条为止；蓝条流内紧跟内容尾（零间隙）；蓝块宽度由 CSS 结构保证
 * （width:100% 相对页块根，页块宽度由 PRINT_PAGE_STYLE 锁定 794px，与视口无关）。
 *
 * 跨环境加固：
 * - 装箱保守化：margin 相加估计 + SAFETY 余量，宁多留白不切坏块
 * - 防孤盒：named page 内容 < 160px 时从上一页匀入内容块（避免末条目孤立漂浮）
 * - 降级路径：环境不支持 named page 时，末页页块按普通块渲染在 A4 流内
 *   （蓝条贴其底部、下方自然留白）——退化为主人认可的 B-a 观感，不出错
 * 历史教训：打印分页绝不做依赖精确实测的裁切——本方案只在「整块搬移」层面装箱，
 * 不切割任何块；实测仅用于决策「块放哪一页」，实际渲染由浏览器自行完成。
 */
const MIN_NAMED_CONTENT = 160 // 防孤盒：named page 至少携带的内容量（px）

/**
 * 打印分页手术：内容按实测高度装箱进固定高度（297mm）页块（break-after: page 强制分页）；
 * 末页 = named page（@page lastpage 动态页高 = 内容尾 + 蓝块 120 + 余量），纸到蓝条为止。
 * 只操作打印窗口内的克隆节点；装箱仅决策「块放哪一页」（整块搬移，不切割任何块），
 * 实际渲染由浏览器自行完成——实测值不用于裁切。
 */
const paginateForPrint = (node: Element) => {
  const doc = node.ownerDocument
  const collectUnits = (parent: Element, acc: Element[]): void => {
    for (const child of Array.from(parent.children)) {
      if (
        child.classList.contains("resume__footer--screen") ||
        child.classList.contains("resume__img--photo") ||
        (child.tagName === "HEADER" && child.classList.contains("bg-resume-blue"))
      )
        continue
      const h = child.getBoundingClientRect().height
      if (h > UNIT_MAX_H && child.children.length > 0) collectUnits(child, acc)
      else acc.push(child)
    }
  }
  const banner = node.querySelector("header.bg-resume-blue")
  const photo = node.querySelector(".resume__img--photo")
  const units: Element[] = []
  collectUnits(node, units)
  // 标题不孤行：标题与其后第一个内容块绑定同页
  const glued: Element[] = []
  for (let i = 0; i < units.length; i++) {
    const u = units[i]
    if (u.classList.contains("resume__title") && i + 1 < units.length) {
      glued.push(u, units[i + 1])
      i += 1
    } else {
      glued.push(u)
    }
  }

  // 测量：单元迁入正文宽（743px）的测量容器，按导出真实宽度实测外高
  const measure = doc.createElement("div")
  measure.style.cssText = `width:${CONTENT_W}px;`
  for (const u of glued) measure.appendChild(u)
  node.appendChild(measure)

  const outerH = (el: Element) => {
    const s = getComputedStyle(el)
    return (
      el.getBoundingClientRect().height +
      parseFloat(s.marginTop || "0") +
      parseFloat(s.marginBottom || "0")
    )
  }
  const SAFETY = 8 // 装箱安全余量：宁多留白不切坏块（跨环境加固，原 2 → 8）
  const CAP_P1 = A4_HEIGHT_PX - BLUE_BLOCK_H
  const CAP_MID = A4_HEIGHT_PX
  const CAP_LAST_CONTENT = A4_HEIGHT_PX - BLUE_BLOCK_H
  const packed: { units: Element[]; cap: number }[] = [{ units: [], cap: CAP_P1 }]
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
  // 末页蓝块预留：末页内容 + 蓝块(120) 超页高时，尾部单元整体移入 named page（保持顺序，有界循环）
  {
    const last = packed[packed.length - 1]
    const moved: Element[] = []
    let guard = 0
    while (
      guard++ < 30 &&
      last.units.length > 1 &&
      last.units.reduce((a, u) => a + outerH(u), 0) > CAP_LAST_CONTENT - SAFETY
    ) {
      moved.unshift(last.units.pop()!)
    }
    if (moved.length) {
      const movedH = moved.reduce((a, u) => a + outerH(u), 0)
      packed.push({ units: moved, cap: movedH + BLUE_BLOCK_H })
    }
  }
  // 防孤盒：named page 内容过少（< MIN_NAMED_CONTENT）时，从上一页匀入内容块，
  // 使末页携带合理内容量而非孤立漂浮小盒（匀入总量不超过该页容量）
  {
    let guard = 0
    while (
      guard++ < 10 &&
      packed.length > 2
    ) {
      const named = packed[packed.length - 1]
      const prev = packed[packed.length - 2]
      const namedH = named.units.reduce((a, u) => a + outerH(u), 0)
      if (namedH >= MIN_NAMED_CONTENT || prev.units.length <= 1) break
      const next = prev.units[prev.units.length - 1]
      const nextH = outerH(next)
      if (namedH + nextH > CAP_LAST_CONTENT - SAFETY) break
      named.units.unshift(prev.units.pop()!)
    }
  }

  // 重建：前 N-1 页 = 固定 297mm 页块（break-after: page 强制分页）；
  // 末页 = named page（动态页高 = 内容尾 + 蓝块 120 + 余量），蓝条流内紧贴内容尾、贴纸底
  const lastPage = packed[packed.length - 1]
  const lastUsed = lastPage.units.reduce((a, u) => a + outerH(u), 0)
  const namedH = Math.ceil(lastUsed + BLUE_BLOCK_H + 1) // 1px 余量在容器内，白对白不可见
  console.log(
    "[paginate] pages:",
    JSON.stringify(packed.map(p => ({ n: p.units.length, cap: Math.round(p.cap), used: Math.round(p.units.reduce((a, u) => a + outerH(u), 0)) }))),
    "lastUsed:", Math.round(lastUsed),
    "namedH:", namedH,
  )
  node.innerHTML = ""
  const injectStyle = (css: string) => {
    const s = doc.createElement("style")
    s.textContent = css
    doc.head.appendChild(s)
  }
  if (packed.length > 1) {
    injectStyle(`@page lastpage { size: 794px ${namedH}px; margin: 0; }`)
  }
  packed.forEach((page, idx) => {
    const isLast = idx === packed.length - 1
    const isP1 = idx === 0
    const pd = doc.createElement("div")
    if (isLast && packed.length > 1) {
      // 末页：named page 动态页高，蓝条在流内紧贴内容尾；页块高 -2px 防 exact-fit 空白页
      pd.style.cssText = `height:${namedH}px;page:lastpage;position:relative;box-sizing:border-box;`
      if (isP1 && photo) pd.appendChild(photo)
      if (isP1 && banner) pd.appendChild(banner)
      const wrap = doc.createElement("div")
      wrap.style.cssText = `margin-left:${M_LEFT}px;margin-right:${M_RIGHT}px;height:${namedH - BLUE_BLOCK_H}px;overflow:hidden;`
      for (const u of page.units) wrap.appendChild(u)
      pd.appendChild(wrap)
      const strip = doc.createElement("div")
      strip.style.cssText = `width:100%;height:${BLUE_BLOCK_H}px;background:#86abbe;`
      pd.appendChild(strip)
    } else {
      // 常规页：固定 A4 高，break-after 强制分页
      pd.style.cssText =
        "height:297mm;position:relative;overflow:hidden;box-sizing:border-box;" +
        (isLast ? "" : "break-after:page;page-break-after:always;")
      if (isP1 && photo) pd.appendChild(photo)
      if (isP1 && banner) pd.appendChild(banner)
      const wrap = doc.createElement("div")
      const reserve = isP1 ? BLUE_BLOCK_H : 0
      wrap.style.cssText = `margin-left:${M_LEFT}px;margin-right:${M_RIGHT}px;height:calc(297mm - ${reserve}px);overflow:hidden;`
      for (const u of page.units) wrap.appendChild(u)
      pd.appendChild(wrap)
      if (isLast) {
        // 单页退化场景（全部内容不满一页）：蓝条流内紧贴内容尾
        const strip = doc.createElement("div")
        strip.style.cssText = `width:100%;height:${BLUE_BLOCK_H}px;background:#86abbe;`
        pd.appendChild(strip)
      }
    }
    node.appendChild(pd)
  })
  return { namedH, pages: packed.length }
}

const makeCustomPrint = (documentTitle: string) => (printIframe: HTMLIFrameElement) => {
  const doc = printIframe.contentDocument
  const win = printIframe.contentWindow
  const node = doc?.querySelector("[data-resume-page]")
  if (!doc || !win || !node) {
    win?.print()
    return Promise.resolve()
  }
  doc.title = documentTitle
  try {
    paginateForPrint(node)
  } catch (e) {
    // 分页手术失败时回退自然流式打印（保证可用性）
    console.error("[resume-export] pagination failed, fallback to natural flow", e)
  }
  win.print()
  return Promise.resolve()
}

export function ResumeExportToolbar({ pageRef }: { pageRef: RefObject<HTMLDivElement> }) {
  const router = useRouter()
  const [isTopWindow, setIsTopWindow] = useState(false)
  const zhIframeRef = useRef<HTMLIFrameElement>(null)
  const enIframeRef = useRef<HTMLIFrameElement>(null)

  // 仅在顶层窗口渲染预载 iframe，避免 iframe 内的简历页再次渲染本组件导致无限嵌套加载
  useEffect(() => {
    try {
      if (window.self === window.top) setIsTopWindow(true)
    } catch {
      // 同源策略异常时按顶层处理失败，保持不渲染 iframe，走降级导出
    }
  }, [])

  const printZh = useReactToPrint({
    documentTitle: EXPORT_FILE_TITLES.zh,
    pageStyle: PRINT_PAGE_STYLE,
    print: makeCustomPrint(EXPORT_FILE_TITLES.zh),
  })
  const printEn = useReactToPrint({
    documentTitle: EXPORT_FILE_TITLES.en,
    pageStyle: PRINT_PAGE_STYLE,
    print: makeCustomPrint(EXPORT_FILE_TITLES.en),
  })

  const currentLocale: ResumeLocale = router.locale === "zh" ? "zh" : "en"

  /** 取目标语言的简历 A4 节点：当前语言直接取页面上渲染的节点，对侧语言取预载 iframe 里的节点 */
  const resolvePrintNode = (locale: ResumeLocale): HTMLElement | null => {
    if (locale === currentLocale) return pageRef.current
    const iframeRef = locale === "zh" ? zhIframeRef : enIframeRef
    const doc = iframeRef.current?.contentDocument
    return doc?.querySelector<HTMLElement>("[data-resume-page]") ?? null
  }

  /** 服务端 PDF：下载 /api/pdf 产物（渲染在服务端 Chromium，Safari/Firefox/Chrome 行为一致） */
  const downloadServerPdf = async (locale: ResumeLocale): Promise<boolean> => {
    try {
      const resp = await fetch(`/api/pdf?lang=${locale}`, { headers: { Accept: "application/pdf" } })
      if (!resp.ok) throw new Error(`pdf service ${resp.status}`)
      const blob = await resp.blob()
      if (!blob.size) throw new Error("empty pdf")
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${EXPORT_FILE_TITLES[locale]}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      return true
    } catch (e) {
      console.warn(`[resume-export] server pdf unavailable (${String(e).slice(0, 120)}), fallback to client print`)
      return false
    }
  }

  const handleExport = async (locale: ResumeLocale) => {
    // 首选：服务端 PDF（跨浏览器一致）
    if (await downloadServerPdf(locale)) return
    // 降级：本机打印流程（named page 加固版；Safari/Firefox 下 named page 可能不生效，
    // 此时自动退化为全 A4 + 蓝条流内贴内容尾的观感，功能不中断）
    const node = resolvePrintNode(locale)
    if (node) {
      printFnOf(printZh, printEn, locale)(() => node)
      return
    }
    // 对侧语言页面未就绪（iframe 加载失败等），降级：按当前语言导出，保证文件名与内容一致
    console.warn(`[resume-export] ${RESUME_PATHS[locale]} not ready, fallback to current locale: ${currentLocale}`)
    printFnOf(printZh, printEn, currentLocale)(() => pageRef.current)
  }

  return (
    <>
      <div className="resume-toolbar w-full max-w-[794px] mx-auto flex justify-end items-center gap-3 py-3">
        <button
          className="resume-toolbar__button"
          onClick={() => void handleExport("zh")}
        >
          <Trans>Export Chinese Resume PDF</Trans>
        </button>
        <button
          className="resume-toolbar__button"
          onClick={() => void handleExport("en")}
        >
          <Trans>Export English Resume PDF</Trans>
        </button>
      </div>
      {isTopWindow && (
        <>
          <iframe
            ref={zhIframeRef}
            src={RESUME_PATHS.zh}
            title="resume-export-zh"
            aria-hidden="true"
            className="resume-export__iframe"
          />
          <iframe
            ref={enIframeRef}
            src={RESUME_PATHS.en}
            title="resume-export-en"
            aria-hidden="true"
            className="resume-export__iframe"
          />
        </>
      )}
    </>
  )
}
