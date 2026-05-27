import Image from "next/image";

export default function BrandPanel() {
  return (
    <div
      className="relative hidden lg:flex flex-col items-center justify-center rounded-r-2xl overflow-hidden px-4 py-8 gap-4"
      style={{ background: "#0d0b2c", minHeight: "100%" }}
    >
      {/* 3D B-mark image */}
      <div className="relative z-10 w-full" style={{ aspectRatio: "1 / 1", margin: "-35% 0" }}>
        <Image
          src="/wimb-bmark-3d.png"
          alt="WIMB B-mark"
          fill
          style={{ objectFit: "contain" }}
          priority
        />
      </div>

      {/* Tagline */}
      <div className="relative z-10 text-center">
        <p className="text-lg font-bold text-white leading-snug tracking-tight">
          Visual-First, Board-Based AI<br />Collaboration Workspace
        </p>
      </div>
    </div>
  );
}
