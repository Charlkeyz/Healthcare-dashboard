import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

export const SvgBankIcon = ({
  className = "!fill-bg-900",
  ...rest
}: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...rest}
    className={`${className}`}>
    <path
      d="M21.25 17.5H23.75V21.25H27.5V23.75H23.75V27.5H21.25V23.75H17.5V21.25H21.25V17.5ZM14.375 1.25L26.25 7.5V10H2.5V7.5L14.375 1.25ZM20 12.5H23.75V15.1L22.5 15C21.625 15 20.7875 15.15 20 15.425V12.5ZM2.5 27.5V23.75H15.1C15.3375 25.175 15.9875 26.4625 16.9125 27.5H2.5ZM12.5 12.5H16.25V18.35C15.675 19.2125 15.275 20.1875 15.1 21.25H12.5V12.5ZM5 12.5H8.75V21.25H5V12.5Z"
      fill="black"
      fill-opacity="0.75"
    />
  </svg>
);

export const FaceIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    {...rest}>
    <circle cx="32" cy="32" r="30" fill="#e0f3fa" />
    <path
      d="M22 38c0-6 4-12 10-12s10 6 10 12"
      stroke="#4fc8e8"
      strokeWidth="2.5"
      fill="none"
    />
    <path
      d="M26 42c0-4 3-8 6-8s6 4 6 8"
      stroke="#4fc8e8"
      strokeWidth="2"
      fill="none"
    />
    <circle cx="32" cy="26" r="3" fill="#4fc8e8" />
  </svg>
);

export const HeartIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    {...rest}>
    <circle cx="32" cy="32" r="30" fill="#ffe6e9" />
    <rect
      x="29"
      y="18"
      width="6"
      height="22"
      rx="3"
      fill="#e74c3c"
      opacity="0.3"
    />
    <circle cx="32" cy="42" r="5" fill="#e74c3c" opacity="0.4" />
    <rect x="30" y="24" width="4" height="16" rx="2" fill="#e74c3c" />
    <circle cx="32" cy="42" r="4" fill="#e74c3c" />
  </svg>
);

export const HeartSmileIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    {...rest}>
    <circle cx="32" cy="32" r="30" fill="#ffe6e9" />
    <path
      d="M32 46s-12-8-12-16c0-5 4-8 8-8 2 0 3 1 4 2 1-1 2-2 4-2 4 0 8 3 8 8 0 8-12 16-12 16z"
      fill="#e74c3c"
      opacity="0.8"
    />
    <path
      d="M22 34h6l2-4 3 8 2-6 3 4h4"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
