// Preloaded into `next start` by smoke-test.mjs: answers Muzekit's API in
// place of the network, and only for a request the route should send.
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  if (!String(url).startsWith("https://api.muzekit.com/")) return realFetch(url, init);
  const auth = new Headers(init.headers).get("authorization") ?? "";
  const body = JSON.parse(init.body ?? "{}");
  const ok = String(url) === "https://api.muzekit.com/v1/sessions" && auth.startsWith("Bearer mk_test_") && body.user?.id === "demo-user";
  return ok ? Response.json({ client_secret: "cs_stub" }) : Response.json({ error: { message: "stub: unexpected request", code: "stub" } }, { status: 400 });
};
