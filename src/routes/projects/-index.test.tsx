// @vitest-environment jsdom

import { cleanup, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { projects } from "#/content/projects";
import { renderWithRouter } from "#/test/router";
import { Route } from "./index";

describe("work index", () => {
	afterEach(cleanup);

	it("links every project by its title and describes it with its tagline", async () => {
		const ProjectsIndex = Route.options.component;
		if (!ProjectsIndex) throw new Error("Work index must render a component");
		await renderWithRouter(<ProjectsIndex />, "/projects");

		expect(
			screen.getByRole("heading", { level: 1, name: "Work" }),
		).toBeInTheDocument();
		for (const project of projects) {
			const link = screen.getByRole("link", { name: project.title });
			expect(link).toHaveAttribute("href", `/projects/${project.projectId}`);
			expect(link).toHaveAccessibleDescription(project.tagline);
		}
	});
});
