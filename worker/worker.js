// Cloudflare Worker: keeps the Anthropic API key secret for the English Corner chat.
// Secrets/vars to set in Cloudflare:
//   ANTHROPIC_API_KEY  (secret)  your key from console.anthropic.com
//   ALLOWED_ORIGIN     (var)     e.g. https://tropa63339-crypto.github.io
// Then put the worker URL into EC_CONFIG.proxyUrl in index.html.

const MODEL = "claude-opus-5-5";
const MAX_TOKENS = 4000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "";
    const cors = {
      "Access-Control-Allow-Origin": allowed || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": request.headers.get("Access-Control-Request-Headers") || "content-type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/v1/messages") {
      return new Response("Not found", { status: 404, headers: cors });
    }
    if (allowed && origin !== allowed) {
      return new Response("Forbidden", { status: 403, headers: cors });
    }

    let body;
    try { body = await request.json(); } catch { return new Response("Bad JSON", { status: 400, headers: cors }); }
    // Only plain chat: fixed model, capped length, no tools.
    body.model = MODEL;
    body.max_tokens = Math.min(Number(body.max_tokens) || MAX_TOKENS, MAX_TOKENS);
    delete body.tools; delete body.mcp_servers; delete body.container;
    if (!Array.isArray(body.messages) || body.messages.length > 60) {
      return new Response("Too many messages", { status: 400, headers: cors });
    }

    const upstream = await fetch("https://api.anthropic.com/v1/messages" + url.search, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": request.headers.get("anthropic-version") || "2023-06-01",
        ...(request.headers.get("anthropic-beta") ? { "anthropic-beta": request.headers.get("anthropic-beta") } : {}),
      },
      body: JSON.stringify(body),
    });
    const headers = new Headers(cors);
    headers.set("content-type", upstream.headers.get("content-type") || "application/json");
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
