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

function printFnOf(
  zhPrint: ReturnType<typeof useReactToPrint>,
  enPrint: ReturnType<typeof useReactToPrint>,
  locale: ResumeLocale,
) {
  return locale === "zh" ? zhPrint : enPrint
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
    preserveAfterPrint: true,
  })
  const printEn = useReactToPrint({
    documentTitle: EXPORT_FILE_TITLES.en,
    pageStyle: PRINT_PAGE_STYLE,
    preserveAfterPrint: true,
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
    if (!node) {
      // 对侧语言页面未就绪（iframe 加载失败等），降级：按当前语言导出，保证文件名与内容一致
      console.warn(`[resume-export] ${RESUME_PATHS[locale]} not ready, fallback to current locale: ${currentLocale}`)
      printFnOf(printZh, printEn, currentLocale)(() => pageRef.current)
      return
    }
    // 字体加载完成后再打印：react-to-print 只等 img/video/stylesheet，不等 document.fonts.ready，
    // 字体晚到会改变文本宽度、推移分页点（分页断点漂移）。取节点所属文档的字体集（对侧语言节点在预载 iframe 里）
    const doc = node.ownerDocument
    const fontsReady: Promise<unknown> =
      doc && doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve()
    fontsReady
      .catch(() => undefined)
      .then(() => {
        printFnOf(printZh, printEn, locale)(() => node)
      })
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
