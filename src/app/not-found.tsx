import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] items-center">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 mask-radial" />
      <div className="container-x relative">
        <div className="hud text-vn-bright">Error 404 // Off track</div>
        <h1 className="mt-4 text-[clamp(2.5rem,8vw,6rem)] font-bold uppercase leading-[0.9]">Lost the racing line.</h1>
        <p className="mt-6 max-w-lg text-silver">This page doesn’t exist — or it hasn’t been built yet.</p>
        <Link href="/" className="btn-primary mt-10">
          Back to the grid →
        </Link>
      </div>
    </div>
  );
}
