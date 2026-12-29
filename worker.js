/**
 * 6.62607015.com — Cloudflare Worker
 * 静态资源由 Workers Assets 分发，HTML 页面在边缘节点按服务端时间（UTC+8）注入动态版权年份（2026 / 2026-当年）。
 */
function getCopyrightYear(startYear) {
  const y = new Date(Date.now() + 8 * 3600 * 1000).getUTCFullYear();
  return y > startYear ? `${startYear}-${y}` : String(startYear);
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const ct = response.headers.get("content-type") || "";
    if (!ct.includes("text/html")) return response;

    const yearText = getCopyrightYear(2026);
    return new HTMLRewriter()
      .on("html", {
        element(el) {
          el.setAttribute("data-copyright-year", yearText);
        },
      })
      .on(".copyright-year", {
        element(el) {
          el.setInnerContent(yearText);
        },
      })
      .transform(response);
  },
};
