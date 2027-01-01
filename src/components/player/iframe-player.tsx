interface IframePlayerProps {
  src: string;
  title: string;
  allowedOrigins: string[];
}

export default function IframePlayer({
  src,
  title,
  allowedOrigins,
}: IframePlayerProps) {
  let source: URL;

  try {
    source = new URL(src);
  } catch {
    return (
      <div
        role="alert"
        className="flex aspect-video items-center
        justify-center bg-slate-950 px-6
        text-sm text-white"
      >
        Invalid video source.
      </div>
    );
  }

  const trusted =
    source.protocol === "https:" &&
    !source.username &&
    !source.password &&
    allowedOrigins.includes(source.origin);

  if (!trusted) {
    return (
      <div
        role="alert"
        className="flex aspect-video items-center
        justify-center bg-slate-950 px-6
        text-center text-sm text-white"
      >
        This video provider is unavailable.
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full bg-black">
      <iframe
        src={source.href}
        title={title}
        allow="autoplay; encrypted-media; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox="allow-scripts allow-same-origin allow-presentation"
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}