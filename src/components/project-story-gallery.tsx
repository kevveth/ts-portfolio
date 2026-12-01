import { type CSSProperties, useState } from "react";
import { ThemedPicture } from "#/components/picture";
import type { GalleryImage } from "#/content/projects";
import { cn } from "#/lib/utils";

const DEFAULT_SIZES =
	"(min-width: 600px) 268px, (min-width: 360px) 320px, calc(100vw - 40px)";

/**
 * Case-study media. An animated slide shows its still until the visitor
 * presses play, so nothing loops on its own (WCAG 2.2.2) and reduced-motion
 * visitors never see motion they didn't ask for.
 */
export function ProjectStoryGallery({
	slides,
	title,
	sizes = DEFAULT_SIZES,
}: {
	slides: readonly GalleryImage[];
	title: string;
	sizes?: string;
}) {
	const [index, setIndex] = useState(0);
	const [playing, setPlaying] = useState(false);
	const slide = slides[index];
	if (!slide) return null;

	const showTo = (next: number) => {
		setPlaying(false);
		setIndex((next + slides.length) % slides.length);
	};
	const { animation } = slide;
	const hasPaging = slides.length > 1;

	return (
		<figure className="news-gallery" aria-label={`${title} screenshots`}>
			<a
				href={slide.fullSrc}
				className="news-gallery-frame"
				style={
					{
						"--gallery-image-position": slide.previewPosition,
						"--gallery-frame-aspect":
							slide.previewFit === "contain"
								? `${slide.picture.img.w} / ${slide.picture.img.h}`
								: undefined,
					} as CSSProperties
				}
				aria-label={`Open full image ${index + 1} of ${slides.length}: ${slide.alt}`}
			>
				{animation && playing ? (
					<>
						<img
							src={animation.src}
							alt={slide.alt}
							width={slide.picture.img.w}
							height={slide.picture.img.h}
							className={cn(
								"block news-gallery-image",
								animation.darkSrc && "theme-light-only",
							)}
						/>
						{animation.darkSrc ? (
							<img
								src={animation.darkSrc}
								alt={slide.alt}
								width={slide.picture.img.w}
								height={slide.picture.img.h}
								className="block news-gallery-image theme-dark-only"
							/>
						) : null}
					</>
				) : (
					<ThemedPicture
						key={slide.fullSrc}
						picture={slide.picture}
						darkPicture={slide.darkPicture}
						alt={slide.alt}
						sizes={sizes}
						loading="eager"
						fetchPriority="high"
						className="block h-full"
						imgClassName="news-gallery-image"
					/>
				)}
			</a>
			{hasPaging || animation ? (
				<figcaption className="news-gallery-controls">
					{animation ? (
						<button
							type="button"
							className="detail-link"
							onClick={() => setPlaying((current) => !current)}
						>
							<span className="link-label">
								{playing ? "pause demo" : "play demo"}
							</span>
						</button>
					) : null}
					{hasPaging ? (
						<>
							<button
								type="button"
								className="detail-link"
								aria-label="Previous image"
								onClick={() => showTo(index - 1)}
							>
								<span className="link-label" aria-hidden>
									←
								</span>
							</button>
							<output aria-live="polite" aria-atomic="true">
								{index + 1} of {slides.length}
							</output>
							<button
								type="button"
								className="detail-link"
								aria-label="Next image"
								onClick={() => showTo(index + 1)}
							>
								<span className="link-label" aria-hidden>
									→
								</span>
							</button>
						</>
					) : null}
				</figcaption>
			) : null}
		</figure>
	);
}
