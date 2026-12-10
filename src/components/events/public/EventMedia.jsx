import { useState } from "react";
import { ImageIcon, Play } from "lucide-react";
import { cn } from "cn";
import { isHttpUrl } from "../../../lib/publicEventUtils";

function GalleryImage({ src, alt, featured = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border",
        featured ? "aspect-[16/10] lg:col-span-2" : "aspect-[4/3]",
      )}
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 10%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-primary) 8%, var(--event-background))",
      }}
    >
      {failed ? (
        <div className="flex size-full flex-col items-center justify-center gap-2 opacity-55">
          <ImageIcon aria-hidden="true" className="size-6" />
          <span className="text-xs">Image unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function EventGallery({ urls, eventName }) {
  const images = Array.isArray(urls)
    ? urls.filter((url) => typeof url === "string" && isHttpUrl(url))
    : [];
  if (!images.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-5 max-w-2xl">
        <p
          className="text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: "var(--event-primary)" }}
        >
          Gallery
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          Moments from {eventName}
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((url, index) => (
          <GalleryImage
            key={`${url}-${index}`}
            src={url}
            alt={`${eventName} gallery image ${index + 1}`}
            featured={index === 0 && images.length > 2}
          />
        ))}
      </div>
    </section>
  );
}

function getVideoPresentation(value) {
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) {
      return { type: "file", url: url.toString() };
    }

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id
        ? {
            type: "embed",
            url: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
          }
        : null;
    }
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const videoId =
        url.searchParams.get("v") ||
        url.pathname.match(/\/(?:embed|shorts)\/([^/]+)/)?.[1];
      return videoId
        ? {
            type: "embed",
            url: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`,
          }
        : null;
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const videoId = url.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
      return videoId
        ? { type: "embed", url: `https://player.vimeo.com/video/${videoId}` }
        : null;
    }
    return { type: "link", url: url.toString() };
  } catch {
    return null;
  }
}

export function PromoVideo({ url }) {
  if (!url) return null;
  const video = getVideoPresentation(url);
  if (!video) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-5">
        <p
          className="text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: "var(--event-primary)" }}
        >
          Preview
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Event film
        </h2>
      </div>
      <div
        className="relative aspect-video overflow-hidden rounded-2xl border shadow-sm"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 10%, transparent)",
          backgroundColor:
            "color-mix(in srgb, var(--event-primary) 8%, var(--event-background))",
        }}
      >
        {video.type === "file" ? (
          <video
            className="size-full"
            src={video.url}
            controls
            preload="metadata"
          >
            Your browser does not support video playback.
          </video>
        ) : video.type === "embed" ? (
          <iframe
            className="size-full"
            src={video.url}
            title="Event preview video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <a
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="flex size-full items-center justify-center gap-2 font-medium hover:underline"
            style={{ color: "var(--event-primary)" }}
          >
            <Play className="size-4" />
            Open event video
          </a>
        )}
      </div>
    </section>
  );
}
