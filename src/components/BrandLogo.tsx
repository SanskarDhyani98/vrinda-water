import Image from "next/image";

type BrandLogoProps = {
  /** Tailwind height classes; allow extra vertical space for leaf / R flourish. */
  className?: string;
  /** Pass true when above the fold (e.g. header). */
  priority?: boolean;
};

/**
 * Official VRINDA wordmark from brand assets (high-resolution horizontal logo).
 */
export function BrandLogo({
  className = "h-14 w-auto py-1 sm:h-16",
  priority = false,
}: BrandLogoProps): React.ReactElement {
  return (
    <Image
      src="/vrinda-logo.png"
      alt="Vrinda logo"
      width={960}
      height={240}
      className={`object-contain object-left ${className}`.trim()}
      priority={priority}
    />
  );
}
