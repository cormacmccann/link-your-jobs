import type { CaseData } from "@/data/projects";
import PortfolioImage from "./PortfolioImage";

export default function CaseHero({ data }: { data: CaseData }) {
  const image = data.heroPanorama ?? data.hero;
  return (
    <figure
      className={`process-hero${data.heroPanorama ? " case-cinematic-hero" : ""}`}
    >
      <PortfolioImage
        src={image.src}
        mobileSrc={data.heroPanorama ? data.hero.src : undefined}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="eager"
        fetchPriority="high"
        sizes={data.heroPanorama ? "100vw" : undefined}
      />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}
