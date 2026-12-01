export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/signin", "/api/"],
      },
    ],
    sitemap: "https://iconicfaculty.com/sitemap.xml",
  };
}
