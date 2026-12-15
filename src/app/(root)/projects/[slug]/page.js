import { projects } from "@/app/data/projects";
import { ProjectDetails } from "@/app/components/ProjectDetails";

// Only known slugs are served; anything else returns a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default function ProjectPage({ params }) {
  return <ProjectDetails slug={params.slug} />;
}
