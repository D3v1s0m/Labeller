import { SVGProps } from "react"

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Main circle */}
      <circle
        cx="12"
        cy="12"
        r="10"
        className="fill-primary"
        opacity="0.2"
      />
      
      {/* Abstract data points */}
      <circle
        cx="8"
        cy="8"
        r="2"
        className="fill-primary"
      />
      <circle
        cx="16"
        cy="8"
        r="2"
        className="fill-primary"
      />
      <circle
        cx="12"
        cy="16"
        r="2"
        className="fill-primary"
      />
      
      {/* Connecting lines */}
      <path
        d="M8 8L12 16L16 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
      
      {/* Label dot animation */}
      <circle
        cx="12"
        cy="12"
        r="1"
        className="fill-primary animate-pulse"
      />
    </svg>
  )
}

export default Logo;

// Usage example with different sizes
export function LogoSmall(props: SVGProps<SVGSVGElement>) {
  return <Logo className="w-6 h-6" {...props} />
}

export function LogoMedium(props: SVGProps<SVGSVGElement>) {
  return <Logo className="w-8 h-8" {...props} />
}

export function LogoLarge(props: SVGProps<SVGSVGElement>) {
  return <Logo className="w-12 h-12" {...props} />
}

export { Logo, LogoSmall, LogoMedium, LogoLarge };

