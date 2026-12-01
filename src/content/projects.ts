/**
 * Adapted from barber-shop/docs/portfolio-case-study.md, October 26, 2026.
 * Media provenance: src/assets/chavos-parlor/README.md.
 *
 * Potions: adapted from Kenneth's approved case study, November 30, 2026.
 * public/media/potions/demo-{light,dark}.gif are byte-for-byte copies of
 * docs/images/ in github.com/kevveth/potions (commit 3bcdf3d): 12-second,
 * 720 × 534 recordings of the popover in Demo mode, which shows made-up
 * readings. They live in public/ because imagetools would re-encode them and
 * drop the animation. src/assets/potions/demo-still-{light,dark}.png are their
 * first frames (extracted with ffmpeg); the case study shows those stills and
 * plays a GIF only when asked, so nothing loops on its own.
 */

import chavosDesignSheet from "#/assets/chavos-parlor/design-sheet.png?gallery";
import chavosDesignSheetFull from "#/assets/chavos-parlor/design-sheet.png?url";
import chavosDesktop from "#/assets/chavos-parlor/production-desktop.png?hero";
import chavosThumbnail from "#/assets/chavos-parlor/production-desktop.png?thumb";
import chavosDesktopFull from "#/assets/chavos-parlor/production-desktop.png?url";
import potionsStillDark from "#/assets/potions/demo-still-dark.png?thumb";
import potionsStill from "#/assets/potions/demo-still-light.png?thumb";

export type ProjectStatus = "live" | "prototype" | "private";
export type GalleryImage = {
	fullSrc: string;
	picture: ImagetoolsPicture;
	alt: string;
	caption?: string;
	previewPosition?: string;
	/** `contain` sizes the frame to the image instead of cropping it to 3:4. */
	previewFit?: "cover" | "contain";
	darkPicture?: ImagetoolsPicture;
	/**
	 * An animated demo. `picture` and `darkPicture` are its first-frame stills;
	 * these GIFs play only when the visitor asks.
	 */
	animation?: { src: string; darkSrc?: string };
};
export type ProjectHighlight = { title: string; body: string };
export type ProjectSection = {
	heading: string;
	paragraphs: readonly string[];
};
export type ProjectLink = { label: string; href: string };
/** `client` work is the service on offer; `personal` covers side projects. */
export type ProjectKind = "client" | "personal";
export type Project = {
	projectId: string;
	title: string;
	kind: ProjectKind;
	tagline: string;
	cover: {
		fullSrc: string;
		picture: ImagetoolsPicture;
		thumbnail: ImagetoolsPicture;
		alt: string;
		previewFit?: GalleryImage["previewFit"];
		darkPicture?: ImagetoolsPicture;
		animation?: GalleryImage["animation"];
	};
	socialImage: string;
	socialImageAlt: string;
	role?: string;
	year: string;
	status: ProjectStatus;
	stack: readonly string[];
	liveUrl?: string;
	links?: readonly ProjectLink[];
	publication: { dateTime: string; label: string };
	story: readonly string[];
	sections?: readonly ProjectSection[];
	summary?: string;
	implementation?: string;
	productionConstraint?: string;
	approach?: string;
	highlights?: readonly ProjectHighlight[];
	gallery: readonly GalleryImage[];
};

const potionsDemo = {
	src: "/media/potions/demo-light.gif",
	darkSrc: "/media/potions/demo-dark.gif",
};

export const projects = [
	{
		projectId: "chavos-parlor",
		title: "Chavo’s Parlor",
		kind: "client",
		tagline:
			"A website for a San Diego barber shop, bringing services, hours, and Square booking together.",
		cover: {
			fullSrc: chavosDesktopFull,
			picture: chavosDesktop,
			thumbnail: chavosThumbnail,
			alt: "Chavo’s Parlor production website, captured October 26, 2026",
		},
		socialImage: "/og/chavos-parlor.jpg",
		socialImageAlt:
			"Chavo’s Parlor case study by Kenneth Rathbun, with a crop of the October 26, 2026 production website capture",
		role: "Design & development",
		year: "2026",
		status: "live",
		stack: [
			"TypeScript",
			"React",
			"TanStack Start",
			"Tailwind",
			"Square SDK",
			"Vercel",
			"Vitest",
			"Playwright",
		],
		liveUrl: "https://chavosparlor.com/",
		publication: { dateTime: "2026-10", label: "10/2026" },
		story: [
			"I designed and built a website for my longtime barber, Chavo’s Parlor in San Diego, bringing services, reviews, hours, location, and Square booking together.",
			"Built with TypeScript, React, TanStack Start, and Tailwind, it reads prices and regular hours from Square. Square handles appointments and payments, with a hosted booking page as a fallback.",
			"The catalog validates responses and can show a saved menu during outages. Testing covered mobile layouts, keyboard navigation, contrast, booking controls, and the live Square form.",
		],
		summary:
			"I designed and developed a responsive website for my longtime barber, Chavo’s Parlor in San Diego. It brings services, reviews, hours, and location information together and connects customers to Square booking. The site launched in October 2026.",
		implementation:
			"I built the site with TypeScript, React, TanStack Start, and Tailwind. The design combines bold typography, a dark background, a rust accent, and photography of the barber’s work. On mobile, a persistent booking control keeps booking accessible while customers browse.",
		approach:
			"The website uses the shop’s existing Square account for service prices, regular hours, and booking. This avoids maintaining a separate price list or scheduling system. Square manages scheduling, customer records, and payments. Booking opens Square’s official widget, with a hosted booking page as a fallback. Native booking links also work without JavaScript.",
		highlights: [
			{
				title: "Testing and reliability",
				body: "The catalog integration validates responses and can display a saved menu with a notice during temporary outages. Menus are removed once they exceed the configured age limit. Testing covered mobile layouts, keyboard navigation, contrast, page structure, booking controls, and the hosted booking fallback. Separate checks on the live site covered the Square form’s labels, keyboard navigation, and focus behavior.",
			},
		],
		gallery: [
			{
				fullSrc: chavosDesignSheetFull,
				picture: chavosDesignSheet,
				alt: "Chavo’s Parlor design sheet: ink #111110, bone #ECE7DC, rust #C9622C; Oswald 600 and Karla 400; desktop/mobile hero 104/60px, headings 48/40px, body 17px; 6px button corners",
				caption: "Design system · palette, typography, and interface details",
			},
		],
	},
	{
		projectId: "potions",
		title: "Potions",
		kind: "personal",
		tagline:
			"A little macOS menu-bar app that shows how much of my Claude and Codex usage I have left, as potion bottles.",
		cover: {
			fullSrc: potionsDemo.src,
			picture: potionsStill,
			thumbnail: potionsStill,
			darkPicture: potionsStillDark,
			animation: potionsDemo,
			alt: "The Potions popover in Demo mode",
			previewFit: "contain",
		},
		socialImage: "/og/potions.jpg",
		socialImageAlt:
			"Potions case study by Kenneth Rathbun, with the first frame of the Potions popover in Demo mode",
		year: "2026",
		status: "live",
		stack: ["Swift", "SwiftUI"],
		links: [
			{ label: "source on github", href: "https://github.com/kevveth/potions" },
			{
				label: "download for mac",
				href: "https://github.com/kevveth/potions/releases/latest",
			},
		],
		publication: { dateTime: "2026-11", label: "11/2026" },
		story: [
			"Potions sits in the Mac menu bar and turns the five-hour and weekly limits I track for Claude and Codex into bottles that drain as I work and refill when each limit resets.",
			"Built November 27–30, 2026, in Swift and SwiftUI. Free and open source. I came up with the idea and reviewed everything; AI agents (Claude Code and Codex) wrote the spec and the code.",
		],
		sections: [
			{
				heading: "Why I made it",
				paragraphs: [
					"I started using Claude and Codex together through their desktop apps, and I wanted a quick way to see my usage without pulling it up in each app.",
					"After a while, keeping an eye on it started to feel like a video game. I've been playing MapleStory Classic here and there, and running out of potions and managing my potion inventory felt a lot like managing my agents' usage. So each limit became a bottle. There's one for the 5-hour limit and one for the weekly limit, for each tool. They drain as I use them and fill back up when the limit resets.",
				],
			},
			{
				heading: "How I built it with agents",
				paragraphs: [
					"I pitched the idea, then used Matt Pocock's agent skills to have an agent grill me on what I was really looking for and what was actually doable. From there, the agent wrote the spec, split it into tickets, and built them one at a time. I reviewed what came back and suggested features as I used the app.",
					"When I reviewed, I mostly ran the app to check that it looked and worked right. I'd also take a quick look at how the files were organized, to fight against overengineering. At one point an agent wanted to add a stream of liquid pouring into the bottle every time it refilled. I pushed back on that, and it came up with the bottle just filling back up instead. I liked that a lot more, so that's what shipped.",
				],
			},
			{
				heading: "A few things that came up",
				paragraphs: [
					"The first plan was to get Claude's usage through Claude Code's status line. Turns out the desktop app never runs status line commands, which was exactly how I was using Claude. So Potions asks the claude and codex command-line tools directly instead. In testing, those checks didn't use any tokens.",
					"There was a shortcut: an undocumented Anthropic endpoint, using the login Claude Code saves in the Mac's Keychain. Potions doesn't use it. It never touches your logins, doesn't make any network requests of its own, and doesn't save your usage anywhere.",
					"One morning, the big Claude bottle was just gone. If you haven't used Claude in a while, it reports the 5-hour limit as empty, and the app took that to mean there was no limit at all. Now an unused limit shows as a full bottle. The tests missed it because the fake data they use never had that case.",
				],
			},
			{
				heading: "Where it's at",
				paragraphs: [
					"It works, and I use it pretty often. I was honestly surprised by how good it looked once it was done. It isn't notarized by Apple, since that takes a paid developer account, so macOS will ask you to approve it the first time you open it.",
				],
			},
			{
				heading: "Looking back",
				paragraphs: [
					"If I did it again, I'd put more work into setting the project up for the agents from the start. That's actually my main focus right now: getting a better understanding of how agents work, and how to set up projects so they work well with them.",
					"For Potions, I'd like to add more AI tools besides Claude and Codex, though most of them don't share their limits in a way Potions can read yet. I'd also like to polish the bottles. They look pretty cool now, but I know they could be even better. I don't have much experience designing with AI yet, but I want to get into it, maybe with 3D tools like Spline or Womp.",
				],
			},
		],
		gallery: [],
	},
] as const satisfies readonly Project[];

export const featuredProject: Project = projects[0];
export function getProject(projectId: string): Project | undefined {
	return projects.find((project) => project.projectId === projectId);
}
