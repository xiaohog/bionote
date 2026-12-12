import type { NextApiRequest, NextApiResponse } from "next"

/**
 * PDF 代理路由：转发 lsee.top 渲染服务的 PDF（HTTPS 同源下载，无 CORS/混合内容问题）。
 * 渲染由服务端 Chromium 完成，与用户浏览器无关（Safari/Firefox/Chrome 一致）。
 * 环境变量：PDF_SERVICE_URL（默认 http://47.120.12.149:3990）
 */
export const config = { api: { responseLimit: "12mb" } }

const PDF_SERVICE_URL = process.env.PDF_SERVICE_URL || "http://47.120.12.149:3990"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "method not allowed" })
    return
  }
  const lang = req.query.lang === "en" ? "en" : req.query.lang === "zh" ? "zh" : null
  if (!lang) {
    res.status(400).json({ error: "lang must be zh or en" })
    return
  }
  const filename = lang === "zh" ? "王欣鸿-前端简历-中文.pdf" : "WangXinhong-Resume-EN.pdf"
  try {
    const upstream = await fetch(`${PDF_SERVICE_URL}/pdf?lang=${lang}`, {
      headers: { Accept: "application/pdf" },
      signal: AbortSignal.timeout(120000),
    })
    if (!upstream.ok) {
      const status = upstream.status === 400 ? 400 : 502
      res.status(status).json({ error: `pdf service responded ${upstream.status}` })
      return
    }
    const buf = Buffer.from(await upstream.arrayBuffer())
    res.setHeader("Content-Type", "application/pdf")
    res.setHeader("Content-Disposition", `attachment; filename="resume-${lang}.pdf"; filename*=UTF-8''${encodeURIComponent(filename)}`)
    res.setHeader("Cache-Control", "no-store")
    res.status(200).send(buf)
  } catch (e) {
    res.status(502).json({ error: "pdf service unreachable" })
  }
}
