import Link from "next/link";
import styles from "./BrandLogo.module.css";

type BrandLogoProps = {
  className?: string;
  href?: string;
  variant?: "public" | "app";
};

export function BrandLogo({ className = "", href = "/dashboard", variant = "public" }: BrandLogoProps) {
  return (
    <Link className={`${styles.logo} ${className}`} href={href} aria-label="Feech Comercio" data-variant={variant}>
      <svg className={styles.mark} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <rect className={styles.markShell} x="5" y="5" width="38" height="38" rx="12" />
        <path className={styles.markF} d="M15 12h19v6H22v6h10v6H22v7h-7V12Z" />
      </svg>
      <span className={styles.wordmark}>
        <strong>Feech</strong>
        <span>Comercio</span>
      </span>
    </Link>
  );
}
