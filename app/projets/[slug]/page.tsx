import type { Metadata } from "next";
import { ProjectPage } from "@/components/pages/project-page";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

/** Quatre pages fixes. Toute autre adresse donne une erreur 404. */
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug)!;
  return { title: `${project.title} | Josué K.`, description: project.description };
}

export default async function Page({ params }: Props) {
  return <ProjectPage slug={(await params).slug} />;
}
