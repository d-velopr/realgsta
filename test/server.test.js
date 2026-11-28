import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { request } from "node:http";
import { createServer } from "../server.js";

let server;
let base;

before(async () => {
  server = createServer({ log: false });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

// Raw request so paths like /../ reach the server un-normalised (fetch would clean them up)
function raw(path, { method = "GET", headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const { port } = server.address();
    const req = request({ host: "127.0.0.1", port, path, method, headers }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("serves the home page at /", async () => {
  const res = await raw("/");
  assert.equal(res.status, 200);
  assert.match(res.headers["content-type"], /^text\/html/);
  assert.match(res.body, /<body data-page="home">/);
});

test("serves pages by name and by clean URL", async () => {
  for (const path of ["/shop.html", "/shop", "/shop/"]) {
    const res = await raw(path);
    assert.equal(res.status, 200, path);
    assert.match(res.body, /data-page="shop"/, path);
  }
});

test("keeps query strings working for product pages", async () => {
  const res = await raw("/product.html?id=gstar-puffer");
  assert.equal(res.status, 200);
  assert.match(res.body, /data-page="product"/);
});

test("serves assets with the right content types", async () => {
  const cases = {
    "/css/style.css": /^text\/css/,
    "/js/catalog.js": /^text\/javascript/,
    "/img/products/hat-blue.jpg": /^image\/jpeg$/,
    "/img/logo/gsta.png": /^image\/png$/,
    "/img/fav/manifest.json": /^application\/manifest\+json/,
  };
  for (const [path, type] of Object.entries(cases)) {
    const res = await raw(path);
    assert.equal(res.status, 200, path);
    assert.match(res.headers["content-type"], type, path);
  }
});

test("answers /favicon.ico from img/fav", async () => {
  const res = await raw("/favicon.ico");
  assert.equal(res.status, 200);
  assert.match(res.headers["content-type"], /^image\/(x-icon|vnd\.microsoft\.icon)$/);
});

test("never serves files outside the public site", async () => {
  for (const path of [
    "/README.md",
    "/server.js",
    "/package.json",
    "/test/server.test.js",
    "/.git/config",
    "/.gitignore",
    "/img/.hidden",
    "/js/.secret.js",
  ]) {
    const res = await raw(path);
    assert.equal(res.status, 404, path);
  }
});

test("blocks path traversal", async () => {
  for (const path of ["/../../etc/passwd", "/css/../../etc/passwd", "/%2e%2e/%2e%2e/etc/passwd", "/css/..%2f..%2fREADME.md", "/img/%00.jpg"]) {
    const res = await raw(path);
    assert.ok([400, 404].includes(res.status), `${path} -> ${res.status}`);
    assert.doesNotMatch(res.body, /root:x:0:0/);
  }
});

test("rejects malformed URL encoding with 400", async () => {
  const res = await raw("/%E0%A4%A");
  assert.equal(res.status, 400);
});

test("unknown pages get the 404 page with a 404 status, and work at any depth", async () => {
  const res = await raw("/no/such/page");
  assert.equal(res.status, 404);
  assert.match(res.headers["content-type"], /^text\/html/);
  assert.match(res.body, /Page not found/);
  // relative links in 404.html must resolve from the site root, not /no/such/
  assert.match(res.body, /<base href="\/">/);
});

test("only GET and HEAD are allowed", async () => {
  const res = await raw("/", { method: "POST" });
  assert.equal(res.status, 405);
  assert.equal(res.headers["allow"], "GET, HEAD");
});

test("HEAD returns headers without a body", async () => {
  const res = await raw("/css/style.css", { method: "HEAD" });
  assert.equal(res.status, 200);
  assert.ok(Number(res.headers["content-length"]) > 0);
  assert.equal(res.body, "");
});

test("supports conditional requests with ETag", async () => {
  const first = await raw("/css/style.css");
  assert.ok(first.headers.etag);
  const second = await raw("/css/style.css", { headers: { "If-None-Match": first.headers.etag } });
  assert.equal(second.status, 304);
  assert.equal(second.body, "");
});

test("sends basic security headers", async () => {
  const res = await raw("/");
  assert.equal(res.headers["x-content-type-options"], "nosniff");
  assert.ok(res.headers["referrer-policy"]);
  assert.ok(res.headers["x-frame-options"]);
});

test("pages revalidate; images can be cached", async () => {
  assert.match((await raw("/")).headers["cache-control"], /no-cache/);
  assert.match((await raw("/img/products/hat-blue.jpg")).headers["cache-control"], /max-age=\d+/);
});
