import type { SVGProps } from 'react';
import { cn } from "@/lib/utils";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="150"
      height="37.5"
      {...props}
    >
      <text
        x="10"
        y="35"
        fontFamily="var(--font-headline), Poppins, sans-serif"
        fontSize="30"
        fontWeight="bold"
        className="fill-foreground"
      >
        SaaS<tspan className="fill-accent">Next</tspan>
      </text>
    </svg>
  );
}
