import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProjectStoryGallery } from "#/components/project-story-gallery";
import { getProject } from "#/content/projects";
import { SITE, SITE_URL } from "#/content/site";
import { cn } from "#/lib/utils";

export const Route = createFileRoute("/projects/$projectId")({
	loader: ({ params }) => {
		const project = getProject(params.projectId);
		if (!project) throw notFound();
		return project;
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const title = `${loaderData.title} | ${SITE.name}`;
		const url = `${SITE_URL}/projects/${loaderData.projectId}`;
		return {
			meta: [
				{ title },
				{ name: "description", content: loaderData.tagline },
				{ property: "og:title", content: title },
				{ property: "og:description", content: loaderData.tagline },
				{ property: "og:url", content: url },
				{
					property: "og:image",
					content: `${SITE_URL}${loaderData.socialImage}`,
				},
				{ property: "og:image:type", content: "image/jpeg" },
				{ property: "og:image:width", content: "1200" },
				{ property: "og:image:height", content: "630" },
				{ property: "og:image:alt", content: loaderData.socialImageAlt },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: loaderData.tagline },
				{
					name: "twitter:image",
					content: `${SITE_URL}${loaderData.socialImage}`,
				},
				{ name: "twitter:image:alt", content: loaderData.socialImageAlt },
			],
			links: [{ rel: "canonical", href: url }],
		};
	},
	notFoundComponent: ProjectNotFound,
	component: ProjectDetail,
});

function ProjectDetail() {
	const project = Route.useLoaderData();
	// Stories with sections read top to bottom in one column: what it is,
	// then the media, then the story. Short stories keep media beside the text.
	const isLongForm = Boolean(project.sections?.length);
	const gallery = (
		<ProjectStoryGallery
			key={project.projectId}
			slides={[project.cover, ...project.gallery]}
			title={project.title}
			sizes={
				isLongForm ? "(min-width: 600px) 560px, calc(100vw - 40px)" : undefined
			}
		/>
	);
	return (
		<article className={cn("project-news", isLongForm && "project-news-long")}>
			{isLongForm ? null : gallery}
			<div className="news-copy">
				<header>
					<p className="news-date">
						<time dateTime={project.publication.dateTime}>
							{project.publication.label}
						</time>
					</p>
					<h1 className="news-title">{project.title}</h1>
				</header>
				<div className="news-body">
					{project.story.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
				<div className="news-actions">
					{project.liveUrl ? (
						<a
							href={project.liveUrl}
							target="_blank"
							rel="noreferrer"
							className="detail-link"
							aria-label={`Visit ${project.title} live site (opens in a new tab)`}
						>
							<span className="link-label">
								visit live site
								<span aria-hidden className="link-arrow">
									↗
								</span>
							</span>
						</a>
					) : null}
					{project.links?.map((link) => (
						<a
							key={link.href}
							href={link.href}
							target="_blank"
							rel="noreferrer"
							className="detail-link"
							aria-label={`${link.label} (opens in a new tab)`}
						>
							<span className="link-label">
								{link.label}
								<span aria-hidden className="link-arrow">
									↗
								</span>
							</span>
						</a>
					))}
				</div>
				{isLongForm ? gallery : null}
				{project.sections?.map((section) => (
					<section key={section.heading} className="news-section news-body">
						<h2 className="news-section-title">{section.heading}</h2>
						{section.paragraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</section>
				))}
			</div>
		</article>
	);
}

function ProjectNotFound() {
	return (
		<article className="site-frame about-page">
			<p className="index-label">404 — not found</p>
			<h1 className="index-label">No project with that name.</h1>
			<p>It may have been renamed, or the link is stale.</p>
			<Link to="/" className="detail-link story-actions">
				<span className="link-label">back home</span>
			</Link>
		</article>
	);
}
