
import type { SVGProps } from "react";

export function EIELogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
      <path d="M19 5v4" />
      <path d="M19 15v4" />
      <path d="M5 5v4" />
      <path d="M5 15v4" />
    </svg>
  );
}
