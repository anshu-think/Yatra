import Image from "next/image";

const FILES = {
  horizontal: {
    "on-cream": "/brand/logo/yatra_lockup_horizontal_on_cream.svg",
    reversed: "/brand/logo/yatra_lockup_horizontal_reversed_on_dark.svg",
  },
  stacked: {
    "on-cream": "/brand/logo/yatra_lockup_stacked_on_cream.svg",
    reversed: "/brand/logo/yatra_lockup_stacked_reversed_on_dark.svg",
  },
  mark: {
    "on-cream": "/brand/logo/yatra_mark_on_cream.svg",
    reversed: "/brand/logo/yatra_mark_reversed_on_dark.svg",
  },
} as const;

const SIZE = {
  horizontal: { width: 175, height: 82 },
  stacked: { width: 99, height: 125 },
  mark: { width: 87, height: 82 },
} as const;

type Variant = keyof typeof FILES;
type Tone = "on-cream" | "reversed";

export function Logo({
  variant,
  tone,
  priority = false,
  decorative = false,
}: {
  variant: Variant;
  tone: Tone;
  priority?: boolean;
  decorative?: boolean;
}) {
  const size = SIZE[variant];
  return (
    <Image
      src={FILES[variant][tone]}
      alt={decorative ? "" : "Yatra"}
      width={size.width}
      height={size.height}
      sizes={variant === "stacked" ? "120px" : "176px"}
      priority={priority}
      className={variant === "stacked" ? "logo-stacked" : "logo-horizontal"}
    />
  );
}
