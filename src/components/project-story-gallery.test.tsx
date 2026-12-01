// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectStoryGallery } from "#/components/project-story-gallery";
import { getProject, type Project } from "#/content/projects";

function slidesOf(project: Project | undefined) {
	if (!project) throw new Error("missing project");
	return [project.cover, ...project.gallery];
}

const imageSources = () =>
	screen.getAllByRole("img").map((image) => image.getAttribute("src"));

describe("project story gallery", () => {
	afterEach(cleanup);

	it("shows an animated demo as a still until the visitor plays it", () => {
		const potions = getProject("potions");
		render(<ProjectStoryGallery slides={slidesOf(potions)} title="Potions" />);

		// One slide: no paging controls to page through.
		expect(
			screen.queryByRole("button", { name: "Next image" }),
		).not.toBeInTheDocument();
		expect(screen.queryByText(/of 1/)).not.toBeInTheDocument();
		expect(imageSources().some((src) => src?.endsWith(".gif"))).toBe(false);

		fireEvent.click(screen.getByRole("button", { name: "play demo" }));
		expect(imageSources()).toEqual([
			"/media/potions/demo-light.gif",
			"/media/potions/demo-dark.gif",
		]);

		fireEvent.click(screen.getByRole("button", { name: "pause demo" }));
		expect(imageSources().some((src) => src?.endsWith(".gif"))).toBe(false);
	});

	it("pages through several screenshots and wraps at both ends", () => {
		const chavos = getProject("chavos-parlor");
		render(
			<ProjectStoryGallery slides={slidesOf(chavos)} title="Chavo’s Parlor" />,
		);
		const status = screen.getByRole("status");
		expect(status).toHaveTextContent("1 of 2");
		expect(
			screen.queryByRole("button", { name: "play demo" }),
		).not.toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: "Next image" }));
		expect(status).toHaveTextContent("2 of 2");
		fireEvent.click(screen.getByRole("button", { name: "Next image" }));
		expect(status).toHaveTextContent("1 of 2");
		fireEvent.click(screen.getByRole("button", { name: "Previous image" }));
		expect(status).toHaveTextContent("2 of 2");
	});
});
