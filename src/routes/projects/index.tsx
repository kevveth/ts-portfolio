import { createFileRoute, Link } from "@tanstack/react-router";
import { type ProjectKind, projects } from "#/content/projects";
import { SITE, SITE_URL } from "#/content/site";

const TITLE = `Projects | ${SITE.name}`;
const DESCRIPTION = "Selected projects and case studies.";

const KIND_LABEL: Record<ProjectKind, string> = {
	client: "client site",
	personal: "side project",
};

export const Route = createFileRoute("/projects/")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{ name: "description", content: DESCRIPTION },
			{ property: "og:title", content: TITLE },
			{ property: "og:description", content: DESCRIPTION },
			{ property: "og:url", content: `${SITE_URL}/projects` },
		],
		links: [{ rel: "canonical", href: `${SITE_URL}/projects` }],
	}),
	component: ProjectsIndex,
});

/** A text index, the same at every width; the home page carries the imagery. */
function ProjectsIndex() {
	return (
		<div className="site-frame project-index">
			<h1 className="index-label">Work</h1>
			<ul className="project-index-list">
				{projects.map((project) => (
					<li key={project.projectId}>
						<Link
							to="/projects/$projectId"
							params={{ projectId: project.projectId }}
							className="project-index-row"
							aria-labelledby={`${project.projectId}-index-title`}
							aria-describedby={`${project.projectId}-index-tagline`}
						>
							<article>
								<p className="project-index-meta">
									<time dateTime={project.publication.dateTime}>
										{project.year}
									</time>
									<span>{KIND_LABEL[project.kind]}</span>
								</p>
								<h2 className="project-index-title">
									<span
										id={`${project.projectId}-index-title`}
										className="link-label"
									>
										{project.title}
									</span>
								</h2>
								<p
									id={`${project.projectId}-index-tagline`}
									className="project-index-tagline"
								>
									{project.tagline}
								</p>
							</article>
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
