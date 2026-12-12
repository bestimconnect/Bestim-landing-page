import Image from "next/image";

// One of the app's 3D car-part renders (public/parts/<name>.webp, transparent, 420px wide).
// Decorative: parts sit beside text that already says everything.
export function Part({ name, className = "", priority }: { name: string; className?: string; priority?: boolean }) {
  return (
    <Image src={`/parts/${name}.webp`} alt="" width={420} height={388} priority={priority} className={`h-auto drop-shadow-[0_1.5rem_1.5rem_rgb(34_46_41/0.22)] ${className}`} />
  );
}
