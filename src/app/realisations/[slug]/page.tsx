import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import ProjectDetailPage from "@/components/ProjectDetailPage";

export const instant = false;

// Projets qui ont une image dans public/og/{slug}.jpg
const OG_IMAGES = new Set([
  "minizon",
  "mymonto",
  "devlink-africa",
  "dorofaba",
  "autovista-motors",
  "maison-lagune",
  "lagune-habitat",
  "sim-ah",
  "the-globul",
  "medicare-bj",
  "fastgrab",
  "salesium",
  "ecommerce-app",
  "the-cabe",
]);

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — ${project.type.fr} | Amadou Issiaka`;
  const description = project.summary.fr;
  // Image d'aperçu propre au projet (LinkedIn, WhatsApp, Facebook…), sinon celle du site.
  const images = OG_IMAGES.has(slug)
    ? [{ url: `/og/${slug}.jpg`, width: 1200, height: 630, alt: project.name }]
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: `/realisations/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "fr_FR",
      siteName: "Amadou Issiaka — Portfolio",
      url: `/realisations/${slug}`,
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images && { images: images.map((i) => i.url) }),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetailPage slug={slug} />;
}
