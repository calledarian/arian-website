import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function Container({ children, className = "" }: Props) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        maxWidth: "var(--max-content)",
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: "var(--space-5)",
        paddingRight: "var(--space-5)",
      }}
    >
      {children}
    </div>
  );
}