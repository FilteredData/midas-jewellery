import type { ReactNode } from "react";
import styles from "./Heading.module.css";

type HeadingProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
};

export function Heading({
  children,
  as: Tag = "h2",
  align = "left",
  className = "",
}: HeadingProps) {
  return (
    <Tag className={`${styles.heading} ${styles[align]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}