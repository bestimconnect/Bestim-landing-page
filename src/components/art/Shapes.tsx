// 3D shapes built from CSS only (gradients, preserve-3d). No library, no images. Decorative.

// A glossy lime ball.
export function Sphere({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`aspect-square rounded-full shadow-[inset_-1.2rem_-1.5rem_3rem_rgb(60_100_10/0.55),inset_1rem_1rem_2rem_rgb(255_255_255/0.55),0_2rem_3rem_-1rem_rgb(34_46_41/0.35)] [background:radial-gradient(circle_at_32%_28%,#f6ffbf,#d3f53d_42%,#9cc81c_78%)] ${className}`}
    />
  );
}

// A slowly turning dark cube with lime edges. `size` is the edge, any CSS length.
export function Cube({ size = "7rem", className = "" }: { size?: string; className?: string }) {
  const face = "absolute inset-0 border border-lime/50 [background:linear-gradient(145deg,#33463c,#171b19)]";
  const half = `calc(${size} / 2)`;
  const faces = [
    `rotateY(0deg) translateZ(${half})`,
    `rotateY(90deg) translateZ(${half})`,
    `rotateY(180deg) translateZ(${half})`,
    `rotateY(-90deg) translateZ(${half})`,
    `rotateX(90deg) translateZ(${half})`,
    `rotateX(-90deg) translateZ(${half})`,
  ];
  return (
    <div aria-hidden className={`[perspective:900px] ${className}`} style={{ width: size, height: size }}>
      <div className="relative size-full animate-spin3d [transform-style:preserve-3d]">
        {faces.map((t) => (
          <div key={t} className={`${face} rounded-[12%]`} style={{ transform: t }} />
        ))}
      </div>
    </div>
  );
}

// A tilted gradient ring (a flat disc with the middle cut out, seen at an angle).
export function Ring({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`[perspective:700px] ${className}`}>
      <div className="aspect-square rounded-full [background:conic-gradient(from_90deg,#d3f53d,#222e29,#d3f53d,#9cc81c,#d3f53d)] [mask-image:radial-gradient(farthest-side,transparent_66%,#000_67%)] [transform:rotateX(68deg)]" />
    </div>
  );
}
