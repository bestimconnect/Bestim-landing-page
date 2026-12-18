import Image, { type StaticImageData } from "next/image";

// Magic UI's iPhone mockup (magicui.design/docs/components/iphone), its dark colours, drawn in SVG.
// The island is black so it sits exactly over the one in screenshots that have it.
// Size it from outside with a width (w-72).
export function Phone({
  src,
  className = "",
  sizes,
  priority,
}: {
  src: StaticImageData;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative aspect-[433/882] drop-shadow-[0_22px_30px_rgb(34_46_41/0.18)] ${className}`}>
      {/* The screen opening (389.5x843.5 at 21.25,19.25) as shares of the frame. */}
      <div className="absolute top-[2.183%] left-[4.908%] h-[95.635%] w-[89.954%] overflow-hidden rounded-[14.31%/6.61%]">
        <Image src={src} alt="" fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
      <svg viewBox="0 0 433 882" aria-hidden className="pointer-events-none absolute inset-0 size-full">
        {/* Each shape is filled even-odd with the screen cut out, so the screenshot shows through. */}
        <path
          fill="#404040"
          d="M1 171q0-1 1-1h1v34H2q-1 0-1-1zM1 234q0-1 1-1h1.500v67H2q-1 0-1-1zM1 319q0-1 1-1h1.500v67H2q-1 0-1-1zM430 279h2q1 0 1 1v104q0 1-1 1h-2z"
        />
        <path
          fill="#404040"
          d="M2 73C2 32.683 34.683 0 75 0H357C397.317 0 430 32.683 430 73V809C430 849.317 397.317 882 357 882H75C34.683 882 2 849.317 2 809Z M6 74C6 35.340 37.340 4 76 4H356C394.660 4 426 35.340 426 74V808C426 846.660 394.660 878 356 878H76C37.340 878 6 846.660 6 808Z"
          fillRule="evenodd"
        />
        <path
          fill="#262626"
          fillRule="evenodd"
          d="M6 74C6 35.340 37.340 4 76 4H356C394.660 4 426 35.340 426 74V808C426 846.660 394.660 878 356 878H76C37.340 878 6 846.660 6 808Z M21.250 75C21.250 44.210 46.210 19.250 77 19.250H355C385.790 19.250 410.750 44.210 410.750 75V807C410.750 837.790 385.790 862.750 355 862.750H77C46.210 862.750 21.250 837.790 21.250 807Z"
        />
        <path
          fill="none"
          stroke="#404040"
          d="M21.250 75C21.250 44.210 46.210 19.250 77 19.250H355C385.790 19.250 410.750 44.210 410.750 75V807C410.750 837.790 385.790 862.750 355 862.750H77C46.210 862.750 21.250 837.790 21.250 807Z"
        />
        <path fill="#404040" opacity="0.5" d="M174 5h84v.5q0 2-2 2h-80q-2 0-2-2z" />
        <rect x="154" y="30" width="124" height="37" rx="18.500" fill="#000" />
      </svg>
    </div>
  );
}
