import { profile, routes } from "./data/site";
import { projects } from "./data/projects";

// Served at /sitemap.xml. New routes and projects are included automatically.
export default function sitemap() {
  const paths = [
    ...routes.map((route) => route.path),
    ...Object.keys(projects).map((slug) => `/projects/${slug}`),
  ];

  return paths.map((path) => ({ url: `${profile.siteUrl}${path}` }));
}
