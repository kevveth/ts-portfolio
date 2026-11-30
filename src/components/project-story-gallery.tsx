import { type CSSProperties, useState } from "react";
import { ThemedPicture } from "#/components/picture";
import type { GalleryImage } from "#/content/projects";

const DEFAULT_SIZES =
	"(min-width: 600px) 268px, (min-width: 360px) 320px, calc(100vw - 40px)";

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
	const slide = slides[index];
	if (!slide) return null;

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
			</a>
			{slides.length > 1 ? (
				<figcaption className="news-gallery-controls">
					<button
						type="button"
						className="detail-link"
						aria-label="Previous image"
						onClick={() =>
							setIndex(
								(current) => (current - 1 + slides.length) % slides.length,
							)
						}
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
						onClick={() => setIndex((current) => (current + 1) % slides.length)}
					>
						<span className="link-label" aria-hidden>
							→
						</span>
					</button>
				</figcaption>
			) : null}
		</figure>
	);
}
