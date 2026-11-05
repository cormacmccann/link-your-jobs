import type { ComponentProps } from "react";
import { portfolioImages } from "@/assets/responsive/portfolioImages";
import ResponsiveImage from "./ResponsiveImage";
import { epsoImages } from "@/assets/epso/images";
import { imacImages } from "@/assets/mockups/images";
import { lunarImages } from "@/assets/mockups/lunarImages";

const imageVariants = (src: string) =>
  lunarImages[src as keyof typeof lunarImages] ??
  imacImages[src as keyof typeof imacImages] ??
  epsoImages[src as keyof typeof epsoImages] ??
  portfolioImages[src as keyof typeof portfolioImages];

export default function PortfolioImage({
  src,
  mobileSrc,
  ...props
}: ComponentProps<"img"> & { src: string; mobileSrc?: string | undefined }) {
  const epso = epsoImages[src as keyof typeof epsoImages];
  const variants = imageVariants(src);
  return variants ? (
    <ResponsiveImage
      {...props}
      variants={variants}
      mobileMax={epso || mobileSrc ? 480 : 840}
      mobileVariants={mobileSrc ? imageVariants(mobileSrc) : undefined}
    />
  ) : (
    <img {...props} src={src} />
  );
}
