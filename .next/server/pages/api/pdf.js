"use strict";
(() => {
var exports = {};
exports.id = 83;
exports.ids = [83];
exports.modules = {

/***/ 730:
/***/ ((module) => {

module.exports = require("next/dist/server/api-utils/node.js");

/***/ }),

/***/ 76:
/***/ ((module) => {

module.exports = require("next/dist/server/future/route-modules/route-module.js");

/***/ }),

/***/ 984:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  config: () => (/* binding */ next_route_loaderkind_PAGES_API_page_2Fapi_2Fpdf_preferredRegion_absolutePagePath_private_next_pages_2Fapi_2Fpdf_ts_middlewareConfigBase64_e30_3D_config),
  "default": () => (/* binding */ next_route_loaderkind_PAGES_API_page_2Fapi_2Fpdf_preferredRegion_absolutePagePath_private_next_pages_2Fapi_2Fpdf_ts_middlewareConfigBase64_e30_3D_),
  routeModule: () => (/* binding */ routeModule)
});

// NAMESPACE OBJECT: ./pages/api/pdf.ts
var pdf_namespaceObject = {};
__webpack_require__.r(pdf_namespaceObject);
__webpack_require__.d(pdf_namespaceObject, {
  config: () => (config),
  "default": () => (handler)
});

// EXTERNAL MODULE: ./node_modules/next/dist/server/future/route-modules/pages-api/module.js
var pages_api_module = __webpack_require__(429);
// EXTERNAL MODULE: ./node_modules/next/dist/server/future/route-kind.js
var route_kind = __webpack_require__(153);
// EXTERNAL MODULE: ./node_modules/next/dist/build/webpack/loaders/next-route-loader/helpers.js
var helpers = __webpack_require__(305);
;// CONCATENATED MODULE: ./pages/api/pdf.ts
/**
 * PDF 代理路由：转发 lsee.top 渲染服务的 PDF（HTTPS 同源下载，无 CORS/混合内容问题）。
 * 渲染由服务端 Chromium 完成，与用户浏览器无关（Safari/Firefox/Chrome 一致）。
 * 环境变量：PDF_SERVICE_URL（默认 http://47.120.12.149:3990）
 */ const config = {
    api: {
        responseLimit: "12mb"
    }
};
const PDF_SERVICE_URL = process.env.PDF_SERVICE_URL || "http://47.120.12.149:3990";
async function handler(req, res) {
    if (req.method !== "GET") {
        res.status(405).json({
            error: "method not allowed"
        });
        return;
    }
    const lang = req.query.lang === "en" ? "en" : req.query.lang === "zh" ? "zh" : null;
    if (!lang) {
        res.status(400).json({
            error: "lang must be zh or en"
        });
        return;
    }
    const filename = lang === "zh" ? "王欣鸿-前端简历-中文.pdf" : "WangXinhong-Resume-EN.pdf";
    try {
        const upstream = await fetch(`${PDF_SERVICE_URL}/pdf?lang=${lang}`, {
            headers: {
                Accept: "application/pdf"
            },
            signal: AbortSignal.timeout(120000)
        });
        if (!upstream.ok) {
            const status = upstream.status === 400 ? 400 : 502;
            res.status(status).json({
                error: `pdf service responded ${upstream.status}`
            });
            return;
        }
        const buf = Buffer.from(await upstream.arrayBuffer());
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `attachment; filename="resume-${lang}.pdf"; filename*=UTF-8''${encodeURIComponent(filename)}`);
        res.setHeader("Cache-Control", "no-store");
        res.status(200).send(buf);
    } catch (e) {
        res.status(502).json({
            error: "pdf service unreachable"
        });
    }
}

;// CONCATENATED MODULE: ./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fpdf&preferredRegion=&absolutePagePath=private-next-pages%2Fapi%2Fpdf.ts&middlewareConfigBase64=e30%3D!
// @ts-ignore this need to be imported from next/dist to be external



const PagesAPIRouteModule = pages_api_module.PagesAPIRouteModule;
// Import the userland code.
// @ts-expect-error - replaced by webpack/turbopack loader

// Re-export the handler (should be the default export).
/* harmony default export */ const next_route_loaderkind_PAGES_API_page_2Fapi_2Fpdf_preferredRegion_absolutePagePath_private_next_pages_2Fapi_2Fpdf_ts_middlewareConfigBase64_e30_3D_ = ((0,helpers/* hoist */.l)(pdf_namespaceObject, "default"));
// Re-export config.
const next_route_loaderkind_PAGES_API_page_2Fapi_2Fpdf_preferredRegion_absolutePagePath_private_next_pages_2Fapi_2Fpdf_ts_middlewareConfigBase64_e30_3D_config = (0,helpers/* hoist */.l)(pdf_namespaceObject, "config");
// Create and export the route module that will be consumed.
const routeModule = new PagesAPIRouteModule({
    definition: {
        kind: route_kind/* RouteKind */.x.PAGES_API,
        page: "/api/pdf",
        pathname: "/api/pdf",
        // The following aren't used in production.
        bundlePath: "",
        filename: ""
    },
    userland: pdf_namespaceObject
});

//# sourceMappingURL=pages-api.js.map

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [172], () => (__webpack_exec__(984)));
module.exports = __webpack_exports__;

})();