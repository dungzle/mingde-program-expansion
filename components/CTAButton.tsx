import Link from "next/link";

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  target?: string;
  rel?: string;
}

export default function CTAButton({
  children,
  href,
  onClick,
  type = "button",
  className,
  target,
  rel,
}: CTAButtonProps) {
  const baseClassName =
    "bg-brand-gold font-bold text-white px-6 py-3 rounded-lg hover:opacity-90 transition inline-flex items-center justify-center";
  const mergedClassName = className
    ? `${baseClassName} ${className}`
    : baseClassName;

  if (href) {
    // External URLs: use <a> tag
    if (href.startsWith("http")) {
      return (
        <a
          href={href}
          className={mergedClassName}
          target={target}
          rel={rel}
        >
          {children}
        </a>
      );
    }
    // Internal URLs: use Next.js Link
    return (
      <Link href={href} className={mergedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={mergedClassName}>
      {children}
    </button>
  );
}
