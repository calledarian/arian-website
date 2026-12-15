import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "0.65rem 1rem",
  fontSize: "0.9375rem",
  fontWeight: 500,
  fontFamily: "var(--font-body)",
  borderRadius: "var(--radius-sm)",
  textDecoration: "none",
  cursor: "pointer",
  lineHeight: 1.25,
};

const variants: Record<Variant, React.CSSProperties> = {
  primary: {
    background: "var(--ink)",
    color: "var(--bg)",
    border: "1px solid var(--ink)",
  },
  secondary: {
    background: "transparent",
    color: "var(--ink)",
    border: "1px solid var(--border)",
  },
  ghost: {
    background: "transparent",
    color: "var(--ink)",
    border: "none",
    padding: 0,
    textDecoration: "underline",
    textUnderlineOffset: 3,
  },
};

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  external,
  className = "",
}: ButtonLinkProps) {
  const style = { ...base, ...variants[variant] };
  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={className}
        style={style}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

type ButtonSubmitProps = {
  variant?: Variant;
  children: ReactNode;
  disabled?: boolean;
};

export function ButtonSubmit({
  variant = "primary",
  children,
  disabled,
}: ButtonSubmitProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      style={{
        ...base,
        ...variants[variant],
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}