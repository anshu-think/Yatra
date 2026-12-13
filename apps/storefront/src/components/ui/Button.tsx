import Link from "next/link";

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "inverted";
  type?: "button" | "submit";
  disabled?: boolean;
  ariaPressed?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  type = "button",
  disabled,
  ariaPressed,
  onClick,
}: Props) {
  const className = `btn btn-${variant}`;
  if (href && !disabled) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <button
      className={className}
      type={type}
      aria-disabled={disabled || undefined}
      aria-pressed={ariaPressed}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </button>
  );
}
