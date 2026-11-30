import { describe, expect, it } from "vitest";
import { getProject, projects } from "./projects";

describe("projects", () => {
	it("describes the maintained Square integration and keeps dated evidence", () => {
		const project = getProject("chavos-parlor");
		expect(project?.approach).toContain(
			"Square manages scheduling, customer records, and payments",
		);
		expect(project?.cover.alt).toContain("October 26, 2026");
		expect(project?.implementation).toContain(
			"TypeScript, React, TanStack Start, and Tailwind",
		);
		expect(project?.highlights?.[0]?.body).toContain(
			"the Square form’s labels, keyboard navigation, and focus behavior",
		);
		expect(JSON.stringify(project)).not.toMatch(
			/Git history|b96f939|unpaid project/,
		);
	});
	it("serves the Potions demo as animated light and dark GIFs with its source and download links", () => {
		const project = getProject("potions");
		// Served from public/: imagetools would flatten the GIF to one frame.
		expect(project?.cover.fullSrc).toBe("/media/potions/demo-light.gif");
		expect(project?.cover.picture.img.src).toBe(project?.cover.fullSrc);
		expect(project?.cover.darkPicture?.img.src).toBe(
			"/media/potions/demo-dark.gif",
		);
		expect(project?.links).toEqual([
			{ label: "Source on GitHub", href: "https://github.com/kevveth/potions" },
			{
				label: "Download for Mac",
				href: "https://github.com/kevveth/potions/releases/latest",
			},
		]);
	});

	it("finds each project by its route id", () => {
		for (const project of projects) {
			expect(getProject(project.projectId)).toBe(project);
		}
	});

	it("returns undefined for an unknown route id", () => {
		expect(getProject("does-not-exist")).toBeUndefined();
	});

	it("uses unique, route-safe ids", () => {
		const ids = projects.map((project) => project.projectId);

		expect(new Set(ids).size).toBe(ids.length);
		for (const id of ids) {
			expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		}
	});
});
