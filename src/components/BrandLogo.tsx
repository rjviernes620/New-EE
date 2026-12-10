import logoImg from "../assets/economic-energy-logo.png";

export type BrandLogoVariant = "on-light" | "on-dark";
export type BrandLogoSize = "sm" | "md" | "lg";

const heightMap: Record<BrandLogoSize, string> = {
  sm: "h-9",
  md: "h-11",
  lg: "h-16",
};

export function BrandLogo({
  variant = "on-light",
  size = "md",
  className = "",
}: {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  className?: string;
}) {
  const imgElement = (
    <img
      src={logoImg}
      alt="Economic Energy"
      className={`${heightMap[size]} w-auto select-none object-contain transition-transform duration-300 group-hover:scale-[1.02]`}
    />
  );

  if (variant === "on-dark") {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-[#f8faf5]/96 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] ring-1 ring-white/20 transition-all duration-300 ${className}`}
      >
        {imgElement}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{imgElement}</span>;
}

export default BrandLogo;
