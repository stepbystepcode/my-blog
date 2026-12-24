"use strict";

function decodeHtmlEntities(text) {
  return String(text)
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)));
}

function stripCodeAndHtml(html) {
  if (!html) {
    return "";
  }

  let text = String(html);

  // Drop highlighted code blocks first so gutter line numbers never leak into excerpts.
  text = text.replace(/<div\b[^>]*class="[^"]*code-container[^"]*"[^>]*>[\s\S]*?<\/div>/gi, " ");
  text = text.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, " ");
  text = text.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, " ");
  text = text.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, " ");
  text = text.replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, " ");
  text = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ");
  text = text.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
  text = text.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, " ");
  text = text.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ");
  text = text.replace(/<[^>]+>/g, " ");
  text = decodeHtmlEntities(text);
  text = text.replace(/\s+/g, " ").trim();

  return text;
}

hexo.extend.helper.register("clean_excerpt", function (html, length) {
  const text = stripCodeAndHtml(html);
  const limit = Number(length) || 200;
  return this.truncate(text, { length: limit });
});
