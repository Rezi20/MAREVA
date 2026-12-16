const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

const root = path.join(__dirname, "..");

test("the homepage is the root index and loads data before its interaction script", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const dataScript = html.indexOf('src="js/site-data.js"');
  const appScript = html.indexOf('src="js/script.js"');

  assert.equal(fs.existsSync(path.join(root, "html", "index.html")), false);
  assert.notEqual(dataScript, -1);
  assert.notEqual(appScript, -1);
  assert.ok(dataScript < appScript);
});

test("site data exposes the expected bilingual content collections", () => {
  const source = fs.readFileSync(path.join(root, "js", "site-data.js"), "utf8");
  const context = { window: {} };

  vm.runInNewContext(source, context);

  const data = context.window.MAREVA_DATA;
  assert.ok(data);
  assert.equal(data.T.title[0], "MAREVA — Digital, made purposeful.");
  assert.equal(data.T.title[1], "MAREVA — Dixhital, me qëllim.");
  assert.equal(data.T.btn_email[0], "Send");
  assert.equal(data.T.btn_email[1], "Dërgo");
  assert.equal(data.T.bk_btn[0], "Book this slot");
  assert.equal(data.T.bk_btn[1], "Rezervo këtë orar");
  for (const key of [
    "nav_cta",
    "h_b1",
    "ind_cta",
    "proj_cta",
    "ap_b",
    "pc_compare",
    "ab_learn",
    "cta_b",
    "btn_email",
    "bk_btn",
  ]) {
    assert.ok(data.T[key].every((label) => !label.includes("↗")), `${key} has no arrow`);
  }
  assert.ok(data.SVC.length > 0);
  assert.ok(data.PROJ.length > 0);
  assert.ok(data.FAQ.length > 0);
});

test("portfolio concepts have unique slugs and bilingual detail content", () => {
  const source = fs.readFileSync(path.join(root, "js", "site-data.js"), "utf8");
  const context = { window: {} };

  vm.runInNewContext(source, context);

  const projects = context.window.MAREVA_DATA.PROJ;
  const slugs = projects.map((project) => project.id);

  assert.equal(new Set(slugs).size, projects.length);
  for (const project of projects) {
    assert.ok(project.id);
    assert.match(project.url, /^https:\/\//);
    assert.equal(project.approach.length, 2);
    assert.ok(
      project.approach.every(
        (text) => typeof text === "string" && text.length > 0,
      ),
    );
    for (const section of [project.journey, project.priorities]) {
      assert.equal(section.length, 2);
      assert.ok(section.every((text) => typeof text === "string" && text.length > 0));
    }
  }
});

test("new information pages load the shared renderer after their site data", () => {
  for (const [file, page] of [
    ["about.html", "about"],
    ["work-detail.html", "work"],
    ["pricing-compare.html", "pricing"],
  ]) {
    const html = fs.readFileSync(path.join(root, "html", file), "utf8");
    const dataScript = html.indexOf('src="../js/site-data.js"');
    const pageScript = html.indexOf('src="../js/information-pages.js"');

    assert.ok(html.includes(`data-page="${page}"`));
    assert.notEqual(dataScript, -1);
    assert.notEqual(pageScript, -1);
    assert.ok(dataScript < pageScript);
  }
});

test("every page footer separates menu and quick links without duplicate destinations", () => {
  const pages = [
    "index.html",
    "html/service.html",
    "html/about.html",
    "html/work-detail.html",
    "html/pricing-compare.html",
  ];
  const quickLinks = [
    "about.html",
    "pricing-compare.html",
    "work-detail.html?project=hospitality",
    "work-detail.html?project=appointments",
    "work-detail.html?project=restaurant",
    "work-detail.html?project=brand-identity",
  ];

  for (const file of pages) {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
    const columns = [...footer.matchAll(/<div class="footer-col">([\s\S]*?)<\/div>/g)];
    const quickColumn = columns[1][1];
    const quickHrefs = [...quickColumn.matchAll(/href="([^"]+)"/g)].map(
      (match) => match[1],
    );
    const expectedQuickLinks =
      file === "index.html" ? quickLinks.map((href) => `html/${href}`) : quickLinks;
    const allHrefs = [...footer.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(
      (match) => match[1],
    );

    assert.equal(columns.length, 4, `${file} should have four footer columns`);
    assert.ok(columns[0][1].includes("Our work"));
    assert.doesNotMatch(columns[0][1], /about\.html|pricing-compare\.html|work-detail\.html/);
    assert.deepEqual(quickHrefs, expectedQuickLinks);
    assert.equal(new Set(allHrefs).size, allHrefs.length, `${file} has duplicate footer links`);
  }
});

test("all HTML pages reference existing local files and fragment targets", () => {
  const htmlRoot = path.join(root, "html");
  const pages = [
    "index.html",
    ...fs
      .readdirSync(htmlRoot)
      .filter((file) => file.endsWith(".html"))
      .map((file) => path.join("html", file)),
  ];
  assert.equal(pages.length, 5);
  const pageContents = new Map(
    pages.map((file) => [file, fs.readFileSync(path.join(root, file), "utf8")]),
  );
  const pageIds = new Map(
    [...pageContents].map(([file, html]) => [
      file,
      new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])),
    ]),
  );

  for (const [file, html] of pageContents) {
    for (const [, rawUrl] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(rawUrl)) continue;

      const [pathAndQuery, fragment] = rawUrl.split("#", 2);
      const localPath = pathAndQuery.split("?", 1)[0];
      const source = path.join(root, file);
      const target = path.resolve(path.dirname(source), localPath || path.basename(file));
      const relativeTarget = path.relative(root, target);

      assert.ok(
        relativeTarget !== ".." &&
          !relativeTarget.startsWith(`..${path.sep}`) &&
          !path.isAbsolute(relativeTarget),
        `${file} contains a local path outside the project: ${rawUrl}`,
      );
      assert.ok(fs.existsSync(target), `${file} references a missing local file: ${rawUrl}`);

      if (fragment) {
        const targetFile = path.relative(root, target);
        assert.ok(
          pageIds.get(targetFile)?.has(decodeURIComponent(fragment)),
          `${file} links to a missing fragment: ${rawUrl}`,
        );
      }
    }
  }
});
