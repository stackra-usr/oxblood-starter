import { test } from "node:test";
import assert from "node:assert/strict";
import { renderPage, validateSite } from "@oxblood/cli/site";

const defaults = { title: "Cart", description: "Estimate", url: "", image: "", indexable: "false" };
const template = '<html lang="en"><head><!--oxblood:metadata--></head></html>';
const app = { name: "Sample", locale: "en" };

test("preview pages omit invented URLs and discourage indexing", () => {
  const html = renderPage(template, app, validateSite(defaults));
  assert.match(html, /noindex,nofollow/);
  assert.doesNotMatch(html, /canonical|og:image|og:url/);
});

test("release URLs require HTTPS and never include credentials or query strings", () => {
  for (const url of ["http://example.org", "https://user:pass@example.org/", "/path", "https://example.org/?token=hidden", "https://example.org/#anchor"]) {
    assert.throws(() => validateSite({...defaults, url}), /HTTPS/);
  }
  assert.throws(() => validateSite({...defaults,indexable:"true"}), /SITE_URL/);
  assert.throws(() => validateSite({...defaults,indexable:"1"}), /true or false/);
});

test("page metadata escapes HTML text and attributes without interpreting replacement patterns", () => {
  const html = renderPage(template, app, validateSite({...defaults, title:"$& </title><script>", description:'" onload="', url:"https://example.org/app/", indexable:"true"}));
  assert.match(html, /canonical" href="https:\/\/example.org\/app\//);
  assert.match(html, /\$&amp; &lt;\/title&gt;/);
  assert.doesNotMatch(html, /<script>|" onload="/);
});
