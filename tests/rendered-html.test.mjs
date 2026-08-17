import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Beauty Kitchen landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="ru">/i);
  assert.match(html, /<title>Beauty Kitchen — студия красоты в Comcity<\/title>/i);
  assert.match(html, /widget\.sonline\.su\/ru\/services\/\?placeid=118603582/);
  assert.match(html, /t\.me\/beautykitchenCC/);
  assert.match(html, /\+7 977 427-70-07/);
  assert.match(html, /Киевское шоссе/);
  assert.match(html, /Ежедневно, 09:00–21:00/);
  assert.match(html, /Коррекция и прореживание бровей/);
  assert.match(html, /Ламинирование ресниц/);
  assert.doesNotMatch(html, /Юлия Мошовец/);
  assert.doesNotMatch(html, /Перманентный макияж/);
  assert.doesNotMatch(html, /Наращивание ресниц — любой эффект и объём/);
});
