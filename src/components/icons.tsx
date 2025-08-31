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
      <path d="M12 12m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
      <path d="M12 12l-3.5 2" />
      <path d="M12 8v-2" />
      <path d="M16 12h2" />
      <path d="M12 16v2" />
      <path d="M8 12h-2" />
    </svg>
  );
}
