import about from "@/content/about.json";
import educations from "@/content/educations.json";
import photography from "@/content/photography.json";
import projects from "@/content/projects.json";
import technologies from "@/content/technologies.json";

// Site content lives in /content, and its images in /public/media.
// Only call this from getStaticProps or getStaticPaths, so the JSON stays out of the browser bundle.
const content = { about, educations, photography, projects, technologies };

export default function getContent(name: keyof typeof content): any {
  return content[name];
}
