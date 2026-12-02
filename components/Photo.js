// Responsive photo. `src` is an image name such as "suite-1": files are public/images/<n>-<width>.webp
// (made by scripts/optimize-images.py; widths in image-manifest.json, shapes in image-sizes.json).
// Shows a quiet placeholder tile when src is empty.
import manifest from "../image-manifest.json";
import sizes from "../image-sizes.json";

export const imgSrcSet = (name) =>
  (manifest[name] || []).map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");

export const imgFallback = (name) => {
  const w = manifest[name] || [];
  return `/images/${name}-${w[w.length - 1]}.webp`;
};

// [width, height] of the largest file, so a tile can keep the photo's own shape
export const imgSize = (name) => sizes[name] || [4, 3];

export default function Photo({ src, alt, className = "", pos = "center", sizes: sz = "(min-width: 1024px) 50vw, 100vw", priority = false }) {
  const empty = "grid place-items-center bg-navy p-4 text-center font-fd text-base font-semibold text-white/50 ";
  return (
    <div className={"relative overflow-hidden bg-mist " + (src ? "" : empty) + className}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imgFallback(src)}
          srcSet={imgSrcSet(src)}
          sizes={sz}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: pos }}
        />
      ) : (
        <span aria-hidden="true">{alt}</span>
      )}
    </div>
  );
}
