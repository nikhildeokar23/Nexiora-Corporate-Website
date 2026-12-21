import { useEffect } from "react";
import company from "../data/company";

const SITE_URL = `https://${company.website}`;

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const SEO = ({ title, description, path = "/" }) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | NEXIORA`
      : "NEXIORA | IT Solutions, Software Development & Digital Transformation";
    document.title = fullTitle;

    const desc =
      description ||
      "NEXIORA delivers IT services, products and digital solutions: software development, AI, cloud, analytics and digital transformation for modern businesses.";

    setMeta("name", "description", desc);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", `${SITE_URL}${path}`);
    setMeta("property", "og:image", `${SITE_URL}/og-image.jpg`);
    setMeta("property", "og:site_name", "NEXIORA");
    setMeta("name", "twitter:image", `${SITE_URL}/og-image.jpg`);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", desc);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${SITE_URL}${path}`);
  }, [title, description, path]);

  return null;
};

export default SEO;
