import { Link } from "@tanstack/react-router";
import { ThemedPicture } from "#/components/picture";
import type { Project } from "#/content/projects";
import { cn } from "#/lib/utils";

/**
 * `feature` is the large tile; it carries the page's LCP image, so it loads
 * eagerly at high priority. `compact` is a thumbnail row for secondary
 * projects and keeps the browser's default priority.
 */
type PreviewVariant = "feature" | "compact";

const IMAGE_SIZES: Record<PreviewVariant, string> = {
	feature: "(min-width: 660px) 620px, calc(100vw - 40px)",
	compact: "128px",
};

export function ProjectPreview({
	project,
	headingAs: Heading = "h3",
	imageMedia,
	variant = "feature",
}: {
	project: Project;
	headingAs?: "h2" | "h3";
	imageMedia?: string;
	variant?: PreviewVariant;
}) {
	const isFeature = variant === "feature";
	return (
		<article
			className={cn("project-preview", !isFeature && "project-preview-compact")}
		>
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
						sizes={IMAGE_SIZES[variant]}
						loading="eager"
						fetchPriority={isFeature ? "high" : undefined}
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
