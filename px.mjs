import { chromium } from "playwright-core"
const exe = process.env.HOME + "/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"
const b = await chromium.launch({ executablePath: exe })
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
await p.goto("https://www.pexels.com/video/drone-footage-of-sunflower-fields-9062577/", { waitUntil: "domcontentloaded", timeout: 60000 })
await p.waitForTimeout(6000)
console.log("TITLE:", await p.title())
const urls = await p.evaluate(() => {
  const out = new Set()
  const re = /https:\/\/videos\.pexels\.com\/video-files\/[^"'\\ )]+\.mp4/g
  for (const m of document.documentElement.innerHTML.matchAll(re)) out.add(m[0])
  document.querySelectorAll("video source, video").forEach((v) => { if (v.src) out.add(v.src) })
  return [...out]
})
console.log(urls.join("\n"))
await b.close()
