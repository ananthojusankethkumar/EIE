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
      <path d="M8 3H4v18h4" />
      <path d="M4 9h4" />
      <path d="M4 15h4" />
      <path d="M14 3h-4v18h4" />
      <path d="M20 3h-4v18h4" />
      <path d="M16 9h4" />
      <path d="M16 15h4" />
    </svg>
  );
}
