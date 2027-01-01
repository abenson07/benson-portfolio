import Image from "next/image";
import { preload } from "react-dom";

import "@/app/home/tear.css";

type TearTransitionProps = {
  variant: "hero" | "footer";
};

const TEAR_SRC = {
  hero: "/home/tear.png",
  footer: "/home/tear-footer.png",
} as const;

export function TearTransition({ variant }: TearTransitionProps) {
  // The hero is cut with this image as a CSS mask, and shows nothing until it
  // loads. Masks are fetched in CORS mode, so the preload has to match.
  if (variant === "hero") {
    preload("/home/tear-footer.png", {
      as: "image",
      crossOrigin: "anonymous",
      fetchPriority: "high",
    });
  }

  return (
    <div
      className={`tear-transition tear-transition--${variant}`}
      data-figma-node={variant === "hero" ? "3051:38055" : "3051:41119"}
    >
      <Image
        className="tear-transition__edge"
        src={TEAR_SRC[variant]}
        alt=""
        fill
        sizes="100vw"
        data-figma-node={variant === "hero" ? "3051:41177" : "3051:41120"}
        priority
        unoptimized
      />
    </div>
  );
}
