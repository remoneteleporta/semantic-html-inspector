import React, { useState } from "react";

const TAG_COLORS = {
  header: "border-orange-500 bg-orange-100",
  nav: "border-blue-700 bg-blue-100",
  section: "border-pink-500 bg-pink-100",
  h1: "border-sky-600 bg-sky-100",
  h2: "border-sky-500 bg-sky-100",
  h3: "border-sky-400 bg-sky-100",
  h4: "border-sky-300 bg-sky-100",
  h5: "border-sky-200 bg-sky-100",
  h6: "border-sky-100 bg-sky-50",
  figure: "border-green-700 bg-green-100",
  article: "border-yellow-600 bg-yellow-100",
  main: "border-purple-600 bg-purple-100",
  aside: "border-indigo-600 bg-indigo-100",
  footer: "border-red-600 bg-red-100",
  summary: "border-teal-600 bg-teal-100",
  mark: "border-amber-500 bg-amber-100",
};

const ALLOWED_TAGS = Object.keys(TAG_COLORS);

function highlightHTML(htmlString) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  doc.querySelectorAll("style, script, link, img").forEach((el) => el.remove());

  function wrapElement(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent.trim();
      if (!text) return "";
      return `<span class='text-sm'>${text.slice(0, 100)}${text.length > 100 ? "..." : ""}</span>`;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const tag = node.tagName.toLowerCase();
    const children = Array.from(node.childNodes).map(wrapElement).join("");

    if (!ALLOWED_TAGS.includes(tag)) {
      return children;
    }

    const colorClass = TAG_COLORS[tag] || "border-gray-300 bg-white";

    return `
      <div class="border rounded-lg p-2 my-2 ${colorClass}">
        <div class="font-semibold text-xs text-gray-700">&lt;${tag}&gt;</div>
        <div class="ml-4">${children}</div>
      </div>
    `;
  }

  return Array.from(doc.body.childNodes).map(wrapElement).join("");
}

export default function HtmlSemanticInspector() {
  const [htmlInput, setHtmlInput] = useState("");
  const [renderedHTML, setRenderedHTML] = useState("");

  return (
    <div className="p-4">
      <textarea
        className="w-full h-40 p-2 border rounded"
        value={htmlInput}
        onChange={(e) => setHtmlInput(e.target.value)}
        placeholder="Paste semantic HTML here"
      />
      <button
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => setRenderedHTML(highlightHTML(htmlInput))}
      >
        Render
      </button>
      <div className="mt-4 space-y-2" dangerouslySetInnerHTML={{ __html: renderedHTML }} />
    </div>
  );
}