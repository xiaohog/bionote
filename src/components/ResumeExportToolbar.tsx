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
 * 打印分页手术：把简历内容按实测高度装入固定高度（297mm）的页块——
 * 每页块底部绝对定位 120px 蓝色通栏块（贴纸底，与分页容差无关），
 * 页块之间用 break-after: page 强制分页。只操作打印窗口内的克隆节点，屏幕 DOM 不受影响。
 */
/**
 * 打印导出走标准 react-to-print 流程（无 DOM 手术、无 named page）：
 * - 打印布局宽度由 PRINT_PAGE_STYLE 锁定 794px（与 @page 纸宽一致），视口宽度不影响导出
 * - 蓝色通栏块（120px）为文档末尾的流内元素，打印时紧跟内容尾（与主人认可过的网页版观感一致）
 * - 下方自然留白到纸边（全 A4 统一，跨浏览器/视口/字体环境 100% 稳定）
 * 历史方案（named page 动态页高 + DOM 分页手术）依赖打印环境实测高度装箱，
 * 跨环境渲染不一致（主人实机 Honors 条目切坏 + 蓝条不满幅），已弃用（见 git 历史 e3cdcce）。
 */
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
  })
  const printEn = useReactToPrint({
    documentTitle: EXPORT_FILE_TITLES.en,
    pageStyle: PRINT_PAGE_STYLE,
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
