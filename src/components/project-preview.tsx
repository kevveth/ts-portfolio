import { Link } from "@tanstack/react-router";
import { ThemedPicture } from "#/components/picture";
import type { Project } from "#/content/projects";

export function ProjectPreview({
	project,
	headingAs: Heading = "h3",
	imageMedia,
}: {
	project: Project;
	headingAs?: "h2" | "h3";
	imageMedia?: string;
}) {
	return (
		<article className="project-preview">
			<Link
				to="/projects/$projectId"
				params={{ projectId: project.projectId }}
				className="project-preview-link"
				aria-label={`View ${project.title} project`}
				aria-describedby={`${project.projectId}-preview-description`}
			>
				<div className="work-preview">
					<ThemedPicture
						picture={project.cover.picture}
						darkPicture={project.cover.darkPicture}
						alt={project.cover.alt}
						media={imageMedia}
						sizes="(min-width: 660px) 620px, calc(100vw - 40px)"
						loading="eager"
						fetchPriority="high"
						className="block h-full"
						imgClassName="work-preview-image"
					/>
				</div>
				<div className="project-preview-caption">
					<Heading className="project-preview-title">{project.title}</Heading>
					<p
						id={`${project.projectId}-preview-description`}
						className="project-preview-description"
					>
						{project.tagline}
					</p>
				</div>
			</Link>
		</article>
	);
}
