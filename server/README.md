# bionote PDF 渲染服务

服务端 PDF 生成：headless Chromium 渲染线上简历页 + 打印分页手术（named page 末页、边距 33/18、宽度锁 794），输出与用户浏览器完全无关（Safari/Firefox/Chrome 行为一致）。

## 部署（lsee.top 服务器）

```bash
# 1. 依赖：Node >= 18 + Chromium（系统包，版本锁定后不再随意升级）
sudo apt install -y chromium-browser   # 或 chromium；记录可执行路径
# 2. 代码与依赖
cd /path/to/bionote/server
npm install --production
# 3. 进程守护（PM2 示例）
CHROME_PATH=/usr/bin/chromium \
RESUME_BASE=https://bionote.vercel.app \
PORT=3990 \
pm2 start index.js --name bionote-pdf && pm2 save
# 4. 验证
curl 'http://127.0.0.1:3990/health'
curl -o test.pdf 'http://127.0.0.1:3990/pdf?lang=zh'
```

## 环境变量

| 变量 | 默认 | 说明 |
|---|---|---|
| PORT | 3990 | 监听端口 |
| RESUME_BASE | https://bionote.vercel.app | 简历页地址基（/zh/resume、/en/resume） |
| CHROME_PATH | /usr/bin/chromium | Chromium 可执行文件路径 |
| CHROME_PROXY | （空） | Chromium 代理（本机联调跨网时用） |
| MAX_RENDER_MS | 90000 | 单次渲染超时 |

## 接口

- `GET /pdf?lang=zh|en` → application/pdf（Content-Disposition 带中英文件名）
- `GET /health` → 服务与浏览器状态

## Vercel 侧

`pages/api/pdf.ts` 为薄代理：`GET /api/pdf?lang=xx` → 转发本服务 → 同源 HTTPS 下载（无 CORS/混合内容问题）。
环境变量 `PDF_SERVICE_URL`（Vercel 项目设置）指向本服务，如 `http://47.120.12.149:3990`。

## 注意

- Chromium 版本锁定：升级前先导出 zh/en 两版与旧版比对（输出应逐字节一致），避免渲染漂移
- 服务器内存：Chromium 渲染峰值 ~300-500MB
- 渲染串行执行（内置队列），并发多时排队——个人简历站流量足够
