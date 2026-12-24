import { readdirSync } from "node:fs";
import { join } from "node:path";

export type GalleryItem = {
  src: string;
  caption: string;
  poster?: string;
  portrait?: boolean;
};

// Drop numbered photos into an album under public/gallery.
// Videos use a matching .poster.jpg thumbnail.
export function albumMedia(album: "defy26" | "neuraldao2"): GalleryItem[] {
  const folder = "gallery/" + album;
  const files = readdirSync(join(process.cwd(), "public", folder), {
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const url = (name: string) => `/${folder}/${encodeURIComponent(name)}`;
  return files
    .filter(
      (name) =>
        /\.(jpe?g|png|webp|avif|mp4)$/i.test(name) &&
        !name.endsWith(".poster.jpg"),
    )
    .map((name) => {
      const base = name.replace(/\.[^.]+$/, "");
      return {
        src: url(name),
        caption: base
          .replace(/-portrait$/, "")
          .replace(/^\d+-/, "")
          .replace(/[-_]/g, " "),
        poster: /\.mp4$/i.test(name) ? url(base + ".poster.jpg") : undefined,
        portrait: base.endsWith("-portrait"),
      };
    });
}

export function defyGallery(): GalleryItem[] {
  const media = albumMedia("defy26");
  return [
    {
      src: "/images/defy26-hacking.jpg",
      caption: "Code review on the hackathon floor",
    },
    {
      src: "/images/defy26-stage.jpg",
      caption: "Opening ceremony at VIT Chennai",
      portrait: true,
    },
    ...media.slice(0, 2),
    { src: "/images/defy26-crew.jpg", caption: "The DeFy ’26 crew" },
    ...media.slice(2, 5),
    { src: "/images/defy26-speakers.jpg", caption: "The speaker panel" },
    ...media.slice(5, 7),
    {
      src: "/gallery/events/defy26.jpg",
      caption: "Teams at MG Auditorium",
      portrait: true,
    },
    ...media.slice(7),
  ];
}
