import { Link } from "@tanstack/react-router";
import { ProjectPreview } from "#/components/project-preview";
import { projects } from "#/content/projects";

const clientWork = projects.filter((project) => project.kind === "client");
const sideProjects = projects.filter((project) => project.kind === "personal");

/** Static content stays readable before hydration and without external services. */
export function Home() {
	return (
		<div className="site-frame personal-home">
			<h1 className="sr-only">Kenneth Rathbun — personal site</h1>
			<div className="home-pitch">
				<p className="home-pitch-line">
					I design and build websites for small businesses.
				</p>
				<p className="home-pitch-detail">
					Design, development, and launch, connected to the tools you already
					use, like Square booking.
				</p>
				<Link to="/contact" className="detail-link home-pitch-action">
					<span className="link-label">
						start a project
						<span aria-hidden className="link-arrow">
							→
						</span>
					</span>
				</Link>
			</div>
			<section id="work" aria-label="work" className="home-work">
				<h2 className="home-group-label">client work</h2>
				<div className="home-feature">
					{clientWork.map((project) => (
						<ProjectPreview key={project.projectId} project={project} />
					))}
				</div>
				{sideProjects.length > 0 ? (
					<>
						<h2 className="home-group-label">side projects</h2>
						<div className="home-side-projects">
							{sideProjects.map((project) => (
								<ProjectPreview
									key={project.projectId}
									project={project}
									variant="compact"
								/>
							))}
						</div>
					</>
				) : null}
			</section>
		</div>
	);
}
