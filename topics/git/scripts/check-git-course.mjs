// Run against a local server: node topics/git/scripts/check-git-course.mjs [base URL]
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, isAbsolute } from "node:path";
import { gitRepositorySections } from "../content/git-repository-article.ts";
import { gitCourseGroups } from "../content/git-course.ts";
import ts from "typescript";

const ids = gitRepositorySections.map(section => section.id);
assert.equal(new Set(ids).size, ids.length, "Section anchors must be unique");
for (const section of gitRepositorySections) {
  for (const paragraph of section.paragraphs) {
    const text = typeof paragraph === "string" ? paragraph : paragraph.text;
    assert.match(text, /^\*\*[^*]+\*\* /, "Each teaching bullet starts with a bold term");
    assert.ok(text.split(/\s+/).length <= 22, `Keep this bullet short: ${text}`);
  }
}
const quiz = gitRepositorySections.flatMap(section => section.blocks ?? []).find(block => block.type === "quiz-mode");
assert.equal(quiz.questions.length, 3);
for (const question of quiz.questions) {
  assert.equal(question.answers.filter(answer => answer.correct).length, 1);
  assert.ok(question.answers.every(answer => answer.explanation.trim().length > 0));
}

// Exercise the exact beginner workflow in an isolated temporary repository.
const tempRoot = realpathSync(tmpdir());
const practice = mkdtempSync(join(tempRoot, "git-course-check-"));
const git = (...args) => execFileSync("git", args, { cwd: practice, encoding: "utf8", env: { ...process.env, LC_ALL: "C" } }).trim();
try {
  git("init", "-b", "main");
  assert.match(git("status"), /No commits yet/);
  writeFileSync(join(practice, "notes.txt"), "My first Git note\n");
  assert.equal(git("-c", "core.excludesFile=", "status", "--short", "--untracked-files=all"), "?? notes.txt");
  assert.equal(git("ls-files"), "", "Saving the file must not stage it");
  assert.equal(readFileSync(join(practice, "notes.txt"), "utf8"), "My first Git note\n");
} finally {
  const target = realpathSync(practice);
  const withinTemp = relative(tempRoot, target);
  assert.ok(!withinTemp.startsWith("..") && !isAbsolute(withinTemp) && withinTemp.startsWith("git-course-check-"));
  rmSync(target, { recursive: true, force: true });
}

const base = process.argv[2] ?? "http://localhost:3000";
async function page(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  return response.text();
}
const course = await page("/courses/git");
assert.match(course, /href="\/articles\/git-repository"/);
assert.match(course, /href="\/learn\/git"/);
assert.doesNotMatch(course, /Course notes|href="\/learn\/git\?view=guides"/);
assert.match(course, /Start the course/);
assert.match(course, /Command reference/);
const primaryLessons = gitCourseGroups.flatMap(group => group.lessons);
const allCoursePaths = primaryLessons.flatMap(lesson => [lesson.href, ...lesson.practice]);
assert.equal(new Set(allCoursePaths).size, allCoursePaths.length, "Each lesson appears once in the course");
for (const path of allCoursePaths) assert.ok(course.includes(`href="${path}"`), `Existing lesson is listed: ${path}`);
// Include every existing Git article, including articles outside the original series.
const registry = ts.createSourceFile("articles.ts", readFileSync(new URL("../../../lib/articles.ts", import.meta.url), "utf8"), ts.ScriptTarget.Latest, true);
function checkRegistry(node) {
  if (ts.isObjectLiteralExpression(node)) {
    const fields = Object.fromEntries(node.properties.filter(ts.isPropertyAssignment).map(property => [property.name.getText(registry), property.initializer]));
    if (fields.topic && ts.isStringLiteral(fields.topic) && fields.topic.text === "Git") {
      assert.ok(allCoursePaths.includes(`/articles/${fields.slug.text}`), `Preserve ${fields.slug.text}`);
    }
  }
  ts.forEachChild(node, checkRegistry);
}
checkRegistry(registry);
for (let index = 0; index < primaryLessons.length; index++) {
  const lesson = primaryLessons[index];
  const html = await page(lesson.href);
  const navigation = html.match(/<nav class="series-navigation" aria-label="Git course navigation">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, `${lesson.href} has course navigation`);
  if (index > 0) assert.ok(navigation.includes(`href="${primaryLessons[index - 1].href}"`), `${lesson.href} previous lesson`);
  if (index < primaryLessons.length - 1) assert.ok(navigation.includes(`href="${primaryLessons[index + 1].href}"`), `${lesson.href} next lesson`);
  assert.doesNotMatch(html, /class="git-navigation"|>Course notes<|>Guides<|>Git guides</);
}
const legacy = await fetch(new URL("/learn/git?view=guides", base));
assert.equal(new URL(legacy.url).pathname, "/courses/git", "Old guide hub leads to the course");
const article = (await page("/articles/git-repository")).replace(/<!--[\s\S]*?-->/g, "");
for (const id of ids) assert.ok(article.includes(`id="${id}"`), id);
assert.match(article, /href="\/courses\/git"/);
assert.match(article, /Question 1 of 3/);
assert.match(article, /Repository flashcards/);
assert.match(await page("/courses"), /href="\/courses\/git"/);
assert.match(await page("/sitemap.xml"), /\/courses\/git</);
console.log("Git course checks passed: all existing articles preserved, unique topic order, previous/next links, legacy hub redirect, Repository quiz, and practice commands.");
