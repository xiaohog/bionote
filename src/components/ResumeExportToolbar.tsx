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
    @media print {
        body {
            color-adjust: exact;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
        }
    }
`

const A4_HEIGHT_PX = (297 * 96) / 25.4 // A4 纸高 297mm → CSS px（与 Chrome 分页一致）
const BLUE_BLOCK_H = 120 // 页底蓝色通栏块高度（主人拍板：与顶部横幅同高同色）
// 每页内容区容量 = 纸高 - 蓝块
const CONTENT_CAP = A4_HEIGHT_PX - BLUE_BLOCK_H

function printFnOf(
  zhPrint: ReturnType<typeof useReactToPrint>,
  enPrint: ReturnType<typeof useReactToPrint>,
  locale: ResumeLocale,
) {
  return locale === "zh" ? zhPrint : enPrint
}

/**
 * 打印分页手术：把简历内容按实测高度装入固定高度（297mm）的页块——
 * 每页块底部绝对定位 120px 蓝色通栏块（贴纸底，与分页容差无关），
 * 页块之间用 break-after: page 强制分页。只操作打印窗口内的克隆节点，屏幕 DOM 不受影响。
 */
const paginateForPrint = (node: Element) => {
  // 1. 收集流内内容单元：块高超过单页内容区时递归下钻到子块
  const collectUnits = (parent: Element, acc: Element[]): void => {
    for (const child of Array.from(parent.children)) {
      // 照片（绝对定位，单独固定在第 1 页顶部）与屏显底条不作为流内容单元收集
      if (
        child.classList.contains("resume__footer--screen") ||
        child.classList.contains("resume__img--photo")
      )
        continue
      const h = child.getBoundingClientRect().height
      if (h > CONTENT_CAP && child.children.length > 0) collectUnits(child, acc)
      else acc.push(child)
    }
  }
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

  // 2. 装箱（margin 简单相加的保守估计：宁空勿裁）
  const outerH = (el: Element) => {
    const s = getComputedStyle(el)
    return (
      el.getBoundingClientRect().height +
      parseFloat(s.marginTop || "0") +
      parseFloat(s.marginBottom || "0")
    )
  }
  const packed: Element[][] = []
  let cur: Element[] = []
  let used = 0
  for (let i = 0; i < glued.length; i++) {
    const u = glued[i]
    const h = outerH(u)
    const isTitle = u.classList.contains("resume__title")
    const groupH = isTitle && i + 1 < glued.length ? h + outerH(glued[i + 1]) : h
    if (used + groupH > CONTENT_CAP - 2 && cur.length > 0) {
      packed.push(cur)
      cur = []
      used = 0
    }
    cur.push(u)
    used += h
  }
  if (cur.length > 0) packed.push(cur)

  // 3. 重建节点：每页一个固定高度页块 + 底部绝对定位蓝块 + 强制分页
  const photo = node.querySelector(".resume__img--photo")
  const parts: string[] = []
  packed.forEach((unitsInPage, idx) => {
    const isLast = idx === packed.length - 1
    const strip = `<div style="position:absolute;left:0;bottom:0;width:100%;height:${BLUE_BLOCK_H}px;background:#86abbe;"></div>`
    const inner = unitsInPage.map((u) => u.outerHTML).join("")
    const photoHtml = idx === 0 && photo ? photo.outerHTML : ""
    parts.push(
      `<div style="height:297mm;position:relative;overflow:hidden;box-sizing:border-box;break-after:${isLast ? "auto" : "page"};page-break-after:${isLast ? "auto" : "always"};">${photoHtml}${strip}${inner}</div>`,
    )
  })
  node.innerHTML = parts.join("")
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

  const handleExport = (locale: ResumeLocale) => {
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
          onClick={() => handleExport("zh")}
        >
          <Trans>Export Chinese Resume PDF</Trans>
        </button>
        <button
          className="resume-toolbar__button"
          onClick={() => handleExport("en")}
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
