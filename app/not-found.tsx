import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[100svh] flex-col justify-center">
      <span className="label-mono">Error 404</span>
      <h1 className="text-display mt-6 text-5xl">Lost the thread.</h1>
      <p className="mt-6 max-w-measure text-lg text-muted">
        This page drifted off the map. Let&apos;s get you back to solid ground.
      </p>
      <Link
        href="/"
        className="link-underline mt-8 inline-flex items-center gap-2 text-fg"
      >
        <ArrowLeft size={18} /> Back home
      </Link>
    </div>
  );
}
