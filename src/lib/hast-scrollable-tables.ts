import { defineHastPlugin } from "satteri";

const headings = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

export const hastScrollableTables = defineHastPlugin({
  name: "hast-scrollable-tables",
  element: {
    filter: ["table"],
    visit(node, ctx) {
      const siblings = ctx.parent(node).children;
      let index = ctx.indexOf(node)! - 1;
      while (index >= 0 && siblings[index].type === "text") index--;
      const previous = siblings[index];
      const label =
        previous?.type === "element" && headings.has(previous.tagName)
          ? ctx.textContent(previous).trim()
          : "";

      ctx.wrapNode(node, {
        type: "element",
        tagName: "div",
        properties: {
          className: ["table-scroll"],
          tabIndex: 0,
          ...(label && { role: "region", ariaLabel: label }),
        },
        children: [],
      });
    },
  },
});
