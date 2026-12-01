import { Link, useLocation } from "@tanstack/react-router";

export function SiteNavigation() {
	const pathname = useLocation({
		select: (location) => location.pathname.replace(/\/$/, "") || "/",
	});
	const workCurrent =
		pathname === "/projects"
			? "page"
			: pathname.startsWith("/projects/")
				? "location"
				: undefined;
	return (
		<div className="personal-navigation">
			<nav aria-label="Main">
				<Link
					to="/projects"
					aria-current={workCurrent}
					activeOptions={{ exact: true }}
				>
					<span className="navigation-label">work</span>
				</Link>
				<Link
					to="/about"
					aria-current={pathname === "/about" ? "page" : undefined}
				>
					<span className="navigation-label">about</span>
				</Link>
				<Link
					to="/contact"
					aria-current={pathname === "/contact" ? "page" : undefined}
				>
					<span className="navigation-label">contact</span>
				</Link>
			</nav>
		</div>
	);
}
