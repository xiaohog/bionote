"use strict";
(() => {
var exports = {};
exports.id = 647;
exports.ids = [647,660];
exports.modules = {

/***/ 3976:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   config: () => (/* binding */ config),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getServerSideProps: () => (/* binding */ getServerSideProps),
/* harmony export */   getStaticPaths: () => (/* binding */ getStaticPaths),
/* harmony export */   getStaticProps: () => (/* binding */ getStaticProps),
/* harmony export */   reportWebVitals: () => (/* binding */ reportWebVitals),
/* harmony export */   routeModule: () => (/* binding */ routeModule),
/* harmony export */   unstable_getServerProps: () => (/* binding */ unstable_getServerProps),
/* harmony export */   unstable_getServerSideProps: () => (/* binding */ unstable_getServerSideProps),
/* harmony export */   unstable_getStaticParams: () => (/* binding */ unstable_getStaticParams),
/* harmony export */   unstable_getStaticPaths: () => (/* binding */ unstable_getStaticPaths),
/* harmony export */   unstable_getStaticProps: () => (/* binding */ unstable_getStaticProps)
/* harmony export */ });
/* harmony import */ var next_dist_server_future_route_modules_pages_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3185);
/* harmony import */ var next_dist_server_future_route_modules_pages_module__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_pages_module__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5244);
/* harmony import */ var next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7182);
/* harmony import */ var next_dist_pages_document__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2940);
/* harmony import */ var next_dist_pages_document__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_dist_pages_document__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var private_next_pages_app_tsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9212);
/* harmony import */ var private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4061);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([private_next_pages_app_tsx__WEBPACK_IMPORTED_MODULE_4__, private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__]);
([private_next_pages_app_tsx__WEBPACK_IMPORTED_MODULE_4__, private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
// @ts-ignore this need to be imported from next/dist to be external



// Import the app and document modules.
// @ts-expect-error - replaced by webpack/turbopack loader

// @ts-expect-error - replaced by webpack/turbopack loader

// Import the userland code.
// @ts-expect-error - replaced by webpack/turbopack loader

const PagesRouteModule = next_dist_server_future_route_modules_pages_module__WEBPACK_IMPORTED_MODULE_0__.PagesRouteModule;
// Re-export the component (should be the default export).
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "default"));
// Re-export methods.
const getStaticProps = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "getStaticProps");
const getStaticPaths = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "getStaticPaths");
const getServerSideProps = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "getServerSideProps");
const config = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "config");
const reportWebVitals = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "reportWebVitals");
// Re-export legacy methods.
const unstable_getStaticProps = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "unstable_getStaticProps");
const unstable_getStaticPaths = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "unstable_getStaticPaths");
const unstable_getStaticParams = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "unstable_getStaticParams");
const unstable_getServerProps = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "unstable_getServerProps");
const unstable_getServerSideProps = (0,next_dist_build_webpack_loaders_next_route_loader_helpers__WEBPACK_IMPORTED_MODULE_2__/* .hoist */ .l)(private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__, "unstable_getServerSideProps");
// Create and export the route module that will be consumed.
const routeModule = new PagesRouteModule({
    definition: {
        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__/* .RouteKind */ .x.PAGES,
        page: "/resume",
        pathname: "/resume",
        // The following aren't used in production.
        bundlePath: "",
        filename: ""
    },
    components: {
        App: private_next_pages_app_tsx__WEBPACK_IMPORTED_MODULE_4__["default"],
        Document: (next_dist_pages_document__WEBPACK_IMPORTED_MODULE_3___default())
    },
    userland: private_next_pages_resume_tsx__WEBPACK_IMPORTED_MODULE_5__
});

//# sourceMappingURL=pages.js.map
__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 1784:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   P: () => (/* binding */ ResumeExportToolbar)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5893);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_to_print__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3158);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _lingui_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1815);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([react_to_print__WEBPACK_IMPORTED_MODULE_2__, _lingui_react__WEBPACK_IMPORTED_MODULE_4__]);
([react_to_print__WEBPACK_IMPORTED_MODULE_2__, _lingui_react__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);





/** 导出 PDF 的默认文件名（浏览器打印对话框取 iframe 文档标题作为文件名） */ const EXPORT_FILE_TITLES = {
    zh: "王欣鸿-前端简历-中文",
    en: "WangXinhong-Resume-EN"
};
/** 对侧语言页面路径（同源静态页，供隐藏 iframe 预载） */ const RESUME_PATHS = {
    zh: "/zh/resume",
    en: "/en/resume"
};
/** 打印窗口页样式：A4 纸、页边距清零、背景色强制打印 */ const PRINT_PAGE_STYLE = `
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
`;
const A4_HEIGHT_PX = 297 * 96 / 25.4 // A4 纸高 297mm → CSS px（与 Chrome 分页一致）
;
const BLUE_BLOCK_H = 120 // 页底蓝色通栏块高度（主人拍板：与顶部横幅同高同色，仅末页）
;
// 左右边距：参考 2026 模板 PIL 实测（左 ≈33px / 右 ≈18px），仅正文内容区留边，横幅与蓝块通栏
const M_LEFT = 33;
const M_RIGHT = 18;
const CONTENT_W = 794 - M_LEFT - M_RIGHT // 正文内容区宽 743px
;
// 单元下钻阈值：保证任一单元 + 末页蓝块必能放入一页（980 + 120 ≤ 1122.52 - 2）
const UNIT_MAX_H = 980;
function printFnOf(zhPrint, enPrint, locale) {
    return locale === "zh" ? zhPrint : enPrint;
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
 */ const MIN_NAMED_CONTENT = 160 // 防孤盒：named page 至少携带的内容量（px）
;
/**
 * 打印分页手术：内容按实测高度装箱进固定高度（297mm）页块（break-after: page 强制分页）；
 * 末页 = named page（@page lastpage 动态页高 = 内容尾 + 蓝块 120 + 余量），纸到蓝条为止。
 * 只操作打印窗口内的克隆节点；装箱仅决策「块放哪一页」（整块搬移，不切割任何块），
 * 实际渲染由浏览器自行完成——实测值不用于裁切。
 */ const paginateForPrint = (node)=>{
    const doc = node.ownerDocument;
    const collectUnits = (parent, acc)=>{
        for (const child of Array.from(parent.children)){
            if (child.classList.contains("resume__footer--screen") || child.classList.contains("resume__img--photo") || child.tagName === "HEADER" && child.classList.contains("bg-resume-blue")) continue;
            const h = child.getBoundingClientRect().height;
            if (h > UNIT_MAX_H && child.children.length > 0) collectUnits(child, acc);
            else acc.push(child);
        }
    };
    const banner = node.querySelector("header.bg-resume-blue");
    const photo = node.querySelector(".resume__img--photo");
    const units = [];
    collectUnits(node, units);
    // 标题不孤行：标题与其后第一个内容块绑定同页
    const glued = [];
    for(let i = 0; i < units.length; i++){
        const u = units[i];
        if (u.classList.contains("resume__title") && i + 1 < units.length) {
            glued.push(u, units[i + 1]);
            i += 1;
        } else {
            glued.push(u);
        }
    }
    // 测量：单元迁入正文宽（743px）的测量容器，按导出真实宽度实测外高
    const measure = doc.createElement("div");
    measure.style.cssText = `width:${CONTENT_W}px;`;
    for (const u of glued)measure.appendChild(u);
    node.appendChild(measure);
    const outerH = (el)=>{
        const s = getComputedStyle(el);
        return el.getBoundingClientRect().height + parseFloat(s.marginTop || "0") + parseFloat(s.marginBottom || "0");
    };
    const SAFETY = 8 // 装箱安全余量：宁多留白不切坏块（跨环境加固，原 2 → 8）
    ;
    const CAP_P1 = A4_HEIGHT_PX - BLUE_BLOCK_H;
    const CAP_MID = A4_HEIGHT_PX;
    const CAP_LAST_CONTENT = A4_HEIGHT_PX - BLUE_BLOCK_H;
    const packed = [
        {
            units: [],
            cap: CAP_P1
        }
    ];
    let used = 0;
    for(let i = 0; i < glued.length; i++){
        const u = glued[i];
        const h = outerH(u);
        const isTitle = u.classList.contains("resume__title");
        const groupH = isTitle && i + 1 < glued.length ? h + outerH(glued[i + 1]) : h;
        let page = packed[packed.length - 1];
        if (used + groupH > page.cap - SAFETY && page.units.length > 0) {
            page = {
                units: [],
                cap: CAP_MID
            };
            packed.push(page);
            used = 0;
        }
        page.units.push(u);
        used += h;
    }
    // 末页蓝块预留：末页内容 + 蓝块(120) 超页高时，尾部单元整体移入 named page（保持顺序，有界循环）
    {
        const last = packed[packed.length - 1];
        const moved = [];
        let guard = 0;
        while(guard++ < 30 && last.units.length > 1 && last.units.reduce((a, u)=>a + outerH(u), 0) > CAP_LAST_CONTENT - SAFETY){
            moved.unshift(last.units.pop());
        }
        if (moved.length) {
            const movedH = moved.reduce((a, u)=>a + outerH(u), 0);
            packed.push({
                units: moved,
                cap: movedH + BLUE_BLOCK_H
            });
        }
    }
    // 防孤盒：named page 内容过少（< MIN_NAMED_CONTENT）时，从上一页匀入内容块，
    // 使末页携带合理内容量而非孤立漂浮小盒（匀入总量不超过该页容量）
    {
        let guard = 0;
        while(guard++ < 10 && packed.length > 2){
            const named = packed[packed.length - 1];
            const prev = packed[packed.length - 2];
            const namedH = named.units.reduce((a, u)=>a + outerH(u), 0);
            if (namedH >= MIN_NAMED_CONTENT || prev.units.length <= 1) break;
            const next = prev.units[prev.units.length - 1];
            const nextH = outerH(next);
            if (namedH + nextH > CAP_LAST_CONTENT - SAFETY) break;
            named.units.unshift(prev.units.pop());
        }
    }
    // 重建：前 N-1 页 = 固定 297mm 页块（break-after: page 强制分页）；
    // 末页 = named page（动态页高 = 内容尾 + 蓝块 120 + 余量），蓝条流内紧贴内容尾、贴纸底
    const lastPage = packed[packed.length - 1];
    const lastUsed = lastPage.units.reduce((a, u)=>a + outerH(u), 0);
    const namedH = Math.ceil(lastUsed + BLUE_BLOCK_H + 1) // 1px 余量在容器内，白对白不可见
    ;
    console.log("[paginate] pages:", JSON.stringify(packed.map((p)=>({
            n: p.units.length,
            cap: Math.round(p.cap),
            used: Math.round(p.units.reduce((a, u)=>a + outerH(u), 0))
        }))), "lastUsed:", Math.round(lastUsed), "namedH:", namedH);
    node.innerHTML = "";
    const injectStyle = (css)=>{
        const s = doc.createElement("style");
        s.textContent = css;
        doc.head.appendChild(s);
    };
    if (packed.length > 1) {
        injectStyle(`@page lastpage { size: 794px ${namedH}px; margin: 0; }`);
    }
    packed.forEach((page, idx)=>{
        const isLast = idx === packed.length - 1;
        const isP1 = idx === 0;
        const pd = doc.createElement("div");
        if (isLast && packed.length > 1) {
            // 末页：named page 动态页高，蓝条在流内紧贴内容尾、贴纸底
            pd.style.cssText = `height:${namedH}px;page:lastpage;position:relative;box-sizing:border-box;`;
            if (isP1 && photo) pd.appendChild(photo);
            if (isP1 && banner) pd.appendChild(banner);
            const wrap = doc.createElement("div");
            wrap.style.cssText = `margin-left:${M_LEFT}px;margin-right:${M_RIGHT}px;height:${namedH - BLUE_BLOCK_H}px;overflow:hidden;`;
            for (const u of page.units)wrap.appendChild(u);
            pd.appendChild(wrap);
            const strip = doc.createElement("div");
            strip.style.cssText = `width:100%;height:${BLUE_BLOCK_H}px;background:#86abbe;`;
            pd.appendChild(strip);
        } else {
            // 常规页：固定 A4 高，break-after 强制分页
            pd.style.cssText = "height:297mm;position:relative;overflow:hidden;box-sizing:border-box;" + (isLast ? "" : "break-after:page;page-break-after:always;");
            if (isP1 && photo) pd.appendChild(photo);
            if (isP1 && banner) pd.appendChild(banner);
            const wrap = doc.createElement("div");
            const reserve = isP1 ? BLUE_BLOCK_H : 0;
            wrap.style.cssText = `margin-left:${M_LEFT}px;margin-right:${M_RIGHT}px;height:calc(297mm - ${reserve}px);overflow:hidden;`;
            for (const u of page.units)wrap.appendChild(u);
            pd.appendChild(wrap);
            if (isLast) {
                // 单页退化场景（全部内容不满一页）：蓝条流内紧贴内容尾
                const strip = doc.createElement("div");
                strip.style.cssText = `width:100%;height:${BLUE_BLOCK_H}px;background:#86abbe;`;
                pd.appendChild(strip);
            }
        }
        node.appendChild(pd);
    });
};
const makeCustomPrint = (documentTitle)=>(printIframe)=>{
        const doc = printIframe.contentDocument;
        const win = printIframe.contentWindow;
        const node = doc?.querySelector("[data-resume-page]");
        if (!doc || !win || !node) {
            win?.print();
            return Promise.resolve();
        }
        doc.title = documentTitle;
        try {
            paginateForPrint(node);
        } catch (e) {
            // 分页手术失败时回退自然流式打印（保证可用性）
            console.error("[resume-export] pagination failed, fallback to natural flow", e);
        }
        win.print();
        return Promise.resolve();
    };
function ResumeExportToolbar({ pageRef }) {
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
    const [isTopWindow, setIsTopWindow] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const zhIframeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const enIframeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    // 仅在顶层窗口渲染预载 iframe，避免 iframe 内的简历页再次渲染本组件导致无限嵌套加载
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        try {
            if (window.self === window.top) setIsTopWindow(true);
        } catch  {
        // 同源策略异常时按顶层处理失败，保持不渲染 iframe，走降级导出
        }
    }, []);
    const printZh = (0,react_to_print__WEBPACK_IMPORTED_MODULE_2__.useReactToPrint)({
        documentTitle: EXPORT_FILE_TITLES.zh,
        pageStyle: PRINT_PAGE_STYLE,
        print: makeCustomPrint(EXPORT_FILE_TITLES.zh)
    });
    const printEn = (0,react_to_print__WEBPACK_IMPORTED_MODULE_2__.useReactToPrint)({
        documentTitle: EXPORT_FILE_TITLES.en,
        pageStyle: PRINT_PAGE_STYLE,
        print: makeCustomPrint(EXPORT_FILE_TITLES.en)
    });
    const currentLocale = router.locale === "zh" ? "zh" : "en";
    /** 取目标语言的简历 A4 节点：当前语言直接取页面上渲染的节点，对侧语言取预载 iframe 里的节点 */ const resolvePrintNode = (locale)=>{
        if (locale === currentLocale) return pageRef.current;
        const iframeRef = locale === "zh" ? zhIframeRef : enIframeRef;
        const doc = iframeRef.current?.contentDocument;
        return doc?.querySelector("[data-resume-page]") ?? null;
    };
    const handleExport = (locale)=>{
        const node = resolvePrintNode(locale);
        if (node) {
            printFnOf(printZh, printEn, locale)(()=>node);
            return;
        }
        // 对侧语言页面未就绪（iframe 加载失败等），降级：按当前语言导出，保证文件名与内容一致
        console.warn(`[resume-export] ${RESUME_PATHS[locale]} not ready, fallback to current locale: ${currentLocale}`);
        printFnOf(printZh, printEn, currentLocale)(()=>pageRef.current);
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "resume-toolbar w-full max-w-[794px] mx-auto flex justify-end items-center gap-3 py-3",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                        className: "resume-toolbar__button",
                        onClick: ()=>handleExport("zh"),
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_4__.Trans, {
                            id: "kUYbgb"
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                        className: "resume-toolbar__button",
                        onClick: ()=>handleExport("en"),
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_4__.Trans, {
                            id: "gNZA6X"
                        })
                    })
                ]
            }),
            isTopWindow && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("iframe", {
                        ref: zhIframeRef,
                        src: RESUME_PATHS.zh,
                        title: "resume-export-zh",
                        "aria-hidden": "true",
                        className: "resume-export__iframe"
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("iframe", {
                        ref: enIframeRef,
                        src: RESUME_PATHS.en,
                        title: "resume-export-en",
                        "aria-hidden": "true",
                        className: "resume-export__iframe"
                    })
                ]
            })
        ]
    });
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 4061:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Resume),
/* harmony export */   getStaticProps: () => (/* binding */ getStaticProps)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5893);
/* harmony import */ var _i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(877);
/* harmony import */ var _lingui_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1815);
/* harmony import */ var _components_Layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4763);
/* harmony import */ var _components_ResumeExportToolbar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1784);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(5675);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_image__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _utils_image__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2524);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_8__);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_i18n__WEBPACK_IMPORTED_MODULE_1__, _lingui_react__WEBPACK_IMPORTED_MODULE_2__, _components_Layout__WEBPACK_IMPORTED_MODULE_3__, _components_ResumeExportToolbar__WEBPACK_IMPORTED_MODULE_4__]);
([_i18n__WEBPACK_IMPORTED_MODULE_1__, _lingui_react__WEBPACK_IMPORTED_MODULE_2__, _components_Layout__WEBPACK_IMPORTED_MODULE_3__, _components_ResumeExportToolbar__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);









const getStaticProps = async (ctx)=>{
    const translation = await (0,_i18n__WEBPACK_IMPORTED_MODULE_1__/* .loadCatalog */ .R)(ctx.locale);
    return {
        props: {
            translation
        }
    };
};
function Resume() {
    const pageRef = (0,react__WEBPACK_IMPORTED_MODULE_7__.useRef)(null);
    const { locale } = (0,next_router__WEBPACK_IMPORTED_MODULE_8__.useRouter)();
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_Layout__WEBPACK_IMPORTED_MODULE_3__/* .Layout */ .A, {
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "w-full max-w-[794px] mx-auto",
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_ResumeExportToolbar__WEBPACK_IMPORTED_MODULE_4__/* .ResumeExportToolbar */ .P, {
                    pageRef: pageRef
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    ref: pageRef,
                    "data-resume-page": true,
                    className: "w-full max-w-[794px] bg-white shadow-md resume__center--main",
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_5___default()), {
                            className: "resume__img--photo",
                            src: (0,_utils_image__WEBPACK_IMPORTED_MODULE_6__/* .imageSrc */ .R)("photoImage"),
                            alt: "resume photo"
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("header", {
                            className: "bg-resume-blue h-[120px] w-full flex items-center px-14",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
                                className: `text-white text-[28px] font-semibold ${locale === "zh" ? "tracking-[0.3em]" : "tracking-[0.06em]"}`,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                    id: "mco0Ps"
                                })
                            })
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("header", {
                            className: "px-14 pt-6 pb-4",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                    className: "text-[26px] font-semibold tracking-wide text-gray-900",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                        id: "Teap+B"
                                    })
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                    className: "text-sm text-gray-600 mt-1",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                        id: "nVUNBs"
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("nav", {
                            className: "px-14 grid grid-cols-2 gap-x-10 gap-y-2 text-sm leading-6 pb-4 border-b border-gray-200",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_5___default()), {
                                            className: "resume__img--navnormal",
                                            src: (0,_utils_image__WEBPACK_IMPORTED_MODULE_6__/* .imageSrc */ .R)("birthdayImage"),
                                            alt: "birth"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 shrink-0 text-gray-500",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "pieVBA"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 font-medium text-gray-900",
                                            children: "1994.10.24"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_5___default()), {
                                            className: "resume__img--navnormal",
                                            src: (0,_utils_image__WEBPACK_IMPORTED_MODULE_6__/* .imageSrc */ .R)("addressImage"),
                                            alt: "address"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 shrink-0 text-gray-500",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "3pVaMT"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 font-medium text-gray-900",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "Y4kdM6"
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_5___default()), {
                                            className: "resume__img--navnormal",
                                            src: (0,_utils_image__WEBPACK_IMPORTED_MODULE_6__/* .imageSrc */ .R)("phoneImage"),
                                            alt: "phone"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 shrink-0 text-gray-500",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "F6p/C4"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 font-medium text-gray-900",
                                            children: "17612200673"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_5___default()), {
                                            className: "resume__img--navnormal",
                                            src: (0,_utils_image__WEBPACK_IMPORTED_MODULE_6__/* .imageSrc */ .R)("emailImage"),
                                            alt: "email"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 shrink-0 text-gray-500",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "9Qs99X"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 font-medium text-gray-900",
                                            children: "2522202958@qq.com"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                    className: "flex items-center",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_5___default()), {
                                            className: "resume__img--navnormal",
                                            src: (0,_utils_image__WEBPACK_IMPORTED_MODULE_6__/* .imageSrc */ .R)("salaryImage"),
                                            alt: "salary"
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 shrink-0 text-gray-500",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "l/ycAZ"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "ml-2 font-medium text-gray-900",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "7yjuOk"
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("main", {
                            className: "px-14",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "A/SzBe"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "resume__content",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "grid grid-cols-[140px_minmax(0,1.2fr)_minmax(0,1.4fr)_150px] gap-x-6 text-sm leading-6 text-gray-800",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: "2017.09-2019.06"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "font-medium text-gray-900",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "KF3ozp"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "pWHDpC"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "U8raoE"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "grid grid-cols-[140px_minmax(0,1.2fr)_minmax(0,1.4fr)_150px] gap-x-6 text-sm leading-6 text-gray-800 mt-1.5",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: "2013.09-2017.06"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "font-medium text-gray-900",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "jYBpMl"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "FmbppG"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "rO3zP7"
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "cqz7I1"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "resume__content text-sm leading-6 text-gray-800 space-y-1.5",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                        id: "QgsLhz"
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                        id: "M57e36"
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                        id: "bLqAwA"
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                        id: "ByI2bf"
                                                    })
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                        id: "T01px2"
                                                    })
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "9ixwEH"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "resume__content",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "text-sm text-gray-500 mb-2",
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                        id: "aVvHWw"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "/SwTjO"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "brN4h/"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "PAjqNi"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "+x8vjK"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "vhb5FR"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "SFa9rv"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "kn0LXM"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "VmU7w+"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "06PGXy"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "+fp4dr"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "HhuIoW"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "xvZt8n"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "S2FLfJ"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "OxrL2m"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "CXJPFq"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "acvSYR"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "4l1PT6"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "LMxHHH"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "HwNv0I"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "jUmudf"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "VJz+lE"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "GUkew8"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__pro--item",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--title",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "Odjny2"
                                                            })
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__pro--content",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "j/Rxx4"
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "pIqaDf"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "resume__content",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__exper--item",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "resume__exper--title text-sm",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "w-[150px] shrink-0 text-gray-500",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "RInpeV"
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "font-medium text-gray-900",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "tNpvGA"
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__exper--content text-sm leading-6",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "EOsOLU"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__exper--item",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "resume__exper--title text-sm",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "w-[150px] shrink-0 text-gray-500",
                                                                    children: "2023.12 - 2025.02"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "font-medium text-gray-900",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "riRM0q"
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__exper--content text-sm leading-6",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "W7Cndo"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__exper--item",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "resume__exper--title text-sm",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "w-[150px] shrink-0 text-gray-500",
                                                                    children: "2021.10 - 2023.11"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "font-medium text-gray-900",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "tHX3Dz"
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__exper--content text-sm leading-6",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "bCbCm+"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__exper--item",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "resume__exper--title text-sm",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "w-[150px] shrink-0 text-gray-500",
                                                                    children: "2020.10 - 2021.09"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "font-medium text-gray-900",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "4WRZt4"
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__exper--content text-sm leading-6",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "Uvf6dJ"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__exper--item",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "resume__exper--title text-sm",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "w-[150px] shrink-0 text-gray-500",
                                                                    children: "2019.07 - 2020.09"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "font-medium text-gray-900",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "Bhdehi"
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__exper--content text-sm leading-6",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "Sy+OJI"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "resume__exper--item",
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                            className: "resume__exper--title text-sm",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "w-[150px] shrink-0 text-gray-500",
                                                                    children: "2018.07 - 2018.12"
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "font-medium text-gray-900",
                                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                        id: "fbLf6l"
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            className: "resume__exper--content text-sm leading-6",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "Jsrj1k"
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "oBFG2u"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "resume__content",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "grid grid-cols-[100px_1fr] gap-x-6 text-sm leading-6 text-gray-800",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: "2017.05"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "Y8Gxob"
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "grid grid-cols-[100px_1fr] gap-x-6 text-sm leading-6 text-gray-800 mt-1.5",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: "2017.09"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                                id: "y31h5C"
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "Cbt7yt"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__content text-sm leading-6 text-gray-800",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "jCP9AC"
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__title",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "65VN7K"
                                            })
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                            className: "resume__content text-sm leading-6 text-gray-800",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lingui_react__WEBPACK_IMPORTED_MODULE_2__.Trans, {
                                                id: "tiKZkC"
                                            })
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("footer", {
                            className: "resume__footer--screen bg-resume-blue h-[120px]"
                        })
                    ]
                })
            ]
        })
    });
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 2524:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  R: () => (/* binding */ imageSrc)
});

;// CONCATENATED MODULE: ./src/images/myIcon/birthday.png
/* harmony default export */ const birthday = ({"src":"/_next/static/media/birthday.e23dfcdf.png","height":13,"width":14,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAHCAYAAAA1WQxeAAAAnElEQVR42iXFOy5EAQBA0Xt5L0M1hUhMItGpVKKxAZ2wA/vQ6CzBGsQidGIFFjCVVujefC6J0xwfX17voEtyxD6AA3AGLcCnAbhS7rc1ghJoAkfBww70WSyVC+pUOoOmdZs3azEU+/ybA4fpaK529CeY/nZSAb7FY2kPODEHcjtA58i1sK7eyY30hdwIqwFYErfFhMysEdyF5sTzL8olQ3HBDZ3SAAAAAElFTkSuQmCC","blurWidth":8,"blurHeight":7});
;// CONCATENATED MODULE: ./src/images/myIcon/address.png
/* harmony default export */ const address = ({"src":"/_next/static/media/address.ef5c1dc7.png","height":13,"width":11,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAApUlEQVR42mMAgbZV+2LaVu570rpq7//WlXsvAdnuYAkgI6Z15b7/QPp9G0hi1d6/QPZfoAYnkORtoOoX7cv2S0JM2WsGMWHfDhDnPVDyAAMSAErcB5nCAFQ1oQ1ibHTrqj3cQMVFQIn/QGPrGbqX72AFCuwGqgYJfIQ6al3b2qMsUGP2iAMF7wIlQRIrGpZsZ4VK7GUB06v2+QDZy+sXbWGGijMDAK3edBSIsRzIAAAAAElFTkSuQmCC","blurWidth":7,"blurHeight":8});
;// CONCATENATED MODULE: ./src/images/myIcon/phone.png
/* harmony default export */ const phone = ({"src":"/_next/static/media/phone.d054919f.png","height":12,"width":12,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAv0lEQVR42j2OQQrCMBREgy4tWhAP0K1HqC7qLbyBJ3CriCZ1LV5B5ad2L9qkXXoGUZF6C12086HtQMjnz+RlxIbsWJJ5KLKBgDD7ShuvmltCapsrMgXuzzrK+lhOlLZLRelQsGC+sPwhsA/PqaviWw+EOXYLSYkHgpnB/K8Ol46otD0ZB2aA49eUBC/uTSDKXBknXVErPF4HCDw5BJID4g7kN85UoFC7DjGJv+NOimwhyebsNSEWd+LiKPqV2oxKVY93SJy/u2EAAAAASUVORK5CYII=","blurWidth":8,"blurHeight":8});
;// CONCATENATED MODULE: ./src/images/myIcon/email.png
/* harmony default export */ const email = ({"src":"/_next/static/media/email.c9538b18.png","height":13,"width":12,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAArElEQVR42iWMPQoCMRCFU3gQO0uxs1/BPYCCpZ23sMu4jZ0/6FrYiMwcQch4AUtBECxtLayF+KEDybz3vpeEqN4IjKgPxPwllvqBYZMzUdOQUgZm9AfQ+wPzAlOJpj3gSKlG19FSN2DevGgSFBSnYucSPQE+A0EGLkS9wy5n6m3gAZ+DcFF4AOaVeosXS367iwERV+CJMP+KbLIL5xYwI1orzJbShsKavYuWxl/LYoLhKN3ppwAAAABJRU5ErkJggg==","blurWidth":7,"blurHeight":8});
;// CONCATENATED MODULE: ./src/images/myIcon/salary.png
/* harmony default export */ const salary = ({"src":"/_next/static/media/salary.15831c45.png","height":10,"width":16,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAbklEQVR42jWLsQ2AMAwEXdKxBpRMkDYzsAVVJrDFKs4MxFTMkGFACm8ULJ30Pv0TZxtEy8xqCVTJpcIlUZt2PQbCE8GFUpMM1BoD+ZxFLzgL5M1aHs4A2R3h/sKKBdYdZHe9cDojZABbJ7gjInoB4qZa0+p+miQAAAAASUVORK5CYII=","blurWidth":8,"blurHeight":5});
;// CONCATENATED MODULE: ./src/images/photo.png
/* harmony default export */ const photo = ({"src":"/_next/static/media/photo.8dff14a8.png","height":313,"width":254,"blurDataURL":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAIAAABVpBlvAAAAiklEQVR42mP49+/f/////4EQCAC5DEDqzZu3M3pau5rqXr95A+SChC6fO7VrctHyhoQDe3ZBhV7cvnxjx+KjSyddOrIXJAQ04vf3L/f2r90xqfrN88dQVV++fj2+fubq9pS7t2+ChDZu2BgWFX/m8J63D6+3tXdUVlYxQMCdew9///sfEBjEwMAAAB8wbdm4zdPgAAAAAElFTkSuQmCC","blurWidth":6,"blurHeight":8});
;// CONCATENATED MODULE: ./src/utils/image.ts






const image_images = {
    birthdayImage: birthday,
    addressImage: address,
    phoneImage: phone,
    emailImage: email,
    salaryImage: salary,
    photoImage: photo
};
const imageSrc = (src)=>{
    if (image_images[src]) {
        return image_images[src];
    } else {
        return "";
    }
};


/***/ }),

/***/ 3076:
/***/ ((module) => {

module.exports = require("next/dist/server/future/route-modules/route-module.js");

/***/ }),

/***/ 4140:
/***/ ((module) => {

module.exports = require("next/dist/server/get-page-files.js");

/***/ }),

/***/ 9716:
/***/ ((module) => {

module.exports = require("next/dist/server/htmlescape.js");

/***/ }),

/***/ 3100:
/***/ ((module) => {

module.exports = require("next/dist/server/render.js");

/***/ }),

/***/ 6368:
/***/ ((module) => {

module.exports = require("next/dist/server/utils.js");

/***/ }),

/***/ 3918:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/amp-context.js");

/***/ }),

/***/ 5732:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/amp-mode.js");

/***/ }),

/***/ 6724:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/constants.js");

/***/ }),

/***/ 5132:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/get-img-props.js");

/***/ }),

/***/ 2796:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/head-manager-context.js");

/***/ }),

/***/ 8743:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/html-context.js");

/***/ }),

/***/ 744:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/image-config-context.js");

/***/ }),

/***/ 5843:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/image-config.js");

/***/ }),

/***/ 8524:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/is-plain-object.js");

/***/ }),

/***/ 4964:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router-context.js");

/***/ }),

/***/ 2470:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/side-effect.js");

/***/ }),

/***/ 618:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/utils/warn-once.js");

/***/ }),

/***/ 968:
/***/ ((module) => {

module.exports = require("next/head");

/***/ }),

/***/ 1853:
/***/ ((module) => {

module.exports = require("next/router");

/***/ }),

/***/ 6689:
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ 6405:
/***/ ((module) => {

module.exports = require("react-dom");

/***/ }),

/***/ 4238:
/***/ ((module) => {

module.exports = import("@lingui/core");;

/***/ }),

/***/ 1815:
/***/ ((module) => {

module.exports = import("@lingui/react");;

/***/ }),

/***/ 3158:
/***/ ((module) => {

module.exports = import("react-to-print");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [940,815,636,675,212,763], () => (__webpack_exec__(3976)));
module.exports = __webpack_exports__;

})();