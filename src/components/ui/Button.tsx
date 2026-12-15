import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-foreground border border-accent hover:brightness-95 active:brightness-90",
  secondary:
    "bg-card text-foreground border border-border hover:border-accent/35 hover:bg-muted",
  ghost: "bg-transparent text-foreground border border-transparent hover:text-accent",
};

type ButtonBaseProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

const baseClass =
  "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium transition-[filter,background-color,border-color,color] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${baseClass} ${variantClass[variant]} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  external,
}: ButtonBaseProps & {
  href: string;
  external?: boolean;
}) {
  const classes = `${baseClass} ${variantClass[variant]} ${className}`.trim();

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}