// Example Sanity Studio schema for the "product" document type.
// This isn't wired into a Studio here — it's a reference for whenever you
// set one up (via `npm create sanity@latest` in a separate Studio project,
// or an embedded Studio route). Field names must match lib/data.js's query:
// name, tagline, detail, status, href, order.

export default {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string", validation: (Rule) => Rule.required() },
    { name: "tagline", title: "Tagline", type: "string" },
    { name: "detail", title: "Detail", type: "text" },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["Live", "In Development", "Concept"] },
      initialValue: "Live",
    },
    { name: "href", title: "Live URL", type: "url" },
    { name: "order", title: "Sort order", type: "number", description: "Lower numbers show first" },
  ],
};
