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

export const LogoIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width="210.582"
    height="48"
    viewBox="0 0 210.582 48"
    className={className}
    {...rest}>
    <defs>
      <clipPath id="clip-path">
        <rect id="Rectangle_17" width="30.422" height="13.998" fill="none" />
      </clipPath>
    </defs>
    <g id="Icon">
      <path
        id="Path_3"
        d="M50.527,68.4l.049-15.694A3.644,3.644,0,0,0,49.55,50.09L37.19,40.26l.039,15.758a3.1,3.1,0,0,0,1.051,2.639l12.242,9.736Z"
        transform="translate(-18.847 -20.403)"
        fill="#006aac"
      />
      <path
        id="Path_4"
        d="M39.32,33.789,54.6,30.213a3.639,3.639,0,0,1,2.782.409l12.36,9.83L54.378,43.959a3.1,3.1,0,0,1-2.811-.434L39.325,33.789Z"
        transform="translate(-19.927 -15.254)"
        fill="#01f0d0"
      />
      <g id="Group_11" transform="translate(0 19.122)" opacity="0.45">
        <g id="Group_10">
          <g id="Group_6" clipPath="url(#clip-path)">
            <g id="Group_9" transform="translate(0 -0.01)">
              <path
                id="Path_5"
                d="M0,42.439l15.28-3.576a3.639,3.639,0,0,1,2.782.409l12.36,9.83L15.058,52.609a3.1,3.1,0,0,1-2.811-.434Z"
                transform="translate(0 -38.75)"
                fill="#6dc2ee"
              />
            </g>
          </g>
        </g>
      </g>
      <path
        id="Path_6"
        d="M50.107,28.143l.049-15.694A3.644,3.644,0,0,0,49.13,9.83L36.77,0l.039,15.758A3.089,3.089,0,0,0,37.865,18.4l12.247,9.741Z"
        transform="translate(-18.634)"
        fill="#0bd984"
      />
      <rect id="Rectangle_5" width="49.815" height="48" fill="none" />
    </g>
    <g
      id="Text"
      transform="translate(62.607 15.27)"
      style={{ mixBlendMode: "normal", isolation: "isolate" }}>
      <path
        id="Path_3-2"
        d="M147.873,31.94V37.5h-5.564V54.446h-5.756V37.5H130.99V31.94h16.878Z"
        transform="translate(-130.99 -31.457)"
        fill="#072635"
      />
      <path
        id="Path_4-2"
        d="M167.419,54.511q.806,1.961,3.6,1.963a4.1,4.1,0,0,0,2.925-1.125l3.857,2.7a8.314,8.314,0,0,1-6.91,2.989,8.962,8.962,0,0,1-6.54-2.4,8.111,8.111,0,0,1-2.461-6.062,8.3,8.3,0,0,1,8.552-8.518,7.816,7.816,0,0,1,5.948,2.412,8.929,8.929,0,0,1,2.121,8.035H167.419Zm-.064-3.694h6.17a2.853,2.853,0,0,0-3.023-2.249,3.011,3.011,0,0,0-3.152,2.249Z"
        transform="translate(-146.65 -37.599)"
        fill="#072635"
      />
      <path
        id="Path_5-2"
        d="M207.537,61.047a8.485,8.485,0,1,1,0-16.967,8.483,8.483,0,0,1,4.326,1.125,7.861,7.861,0,0,1,3,3.023L210.3,50.862a2.951,2.951,0,0,0-2.8-1.573,3.019,3.019,0,0,0-2.249.917,3.558,3.558,0,0,0,0,4.725,3.027,3.027,0,0,0,2.249.917,2.87,2.87,0,0,0,2.8-1.608l4.562,2.634a7.836,7.836,0,0,1-3,3.053,8.483,8.483,0,0,1-4.326,1.125Z"
        transform="translate(-165.451 -37.609)"
        fill="#072635"
      />
      <path
        id="Path_6-2"
        d="M244.44,37.918A5.559,5.559,0,0,1,248.7,39.7a7.267,7.267,0,0,1,1.657,5.129v9.613h-5.337V45.508a2.526,2.526,0,0,0-.661-1.894,2.4,2.4,0,0,0-1.751-.641,2.5,2.5,0,0,0-1.943.755,3.115,3.115,0,0,0-.691,2.17V54.45H234.64V31.94h5.337v8.035a5.089,5.089,0,0,1,4.469-2.057Z"
        transform="translate(-183.518 -31.457)"
        fill="#072635"
      />
      <path
        id="Path_7"
        d="M275.219,71.608a3.26,3.26,0,0,1-2.4-.982,3.317,3.317,0,0,1,.015-4.725,3.283,3.283,0,0,1,2.377-.981,3.344,3.344,0,0,1,0,6.688Z"
        transform="translate(-202.37 -48.17)"
        fill="#0bd984"
      />
      <path
        id="Path_8"
        d="M298.374,54.427A11.431,11.431,0,0,1,286.64,42.694a11.746,11.746,0,0,1,17.391-10.289,10.8,10.8,0,0,1,4.084,3.891l-4.982,2.861a4.6,4.6,0,0,0-1.914-1.879,6.367,6.367,0,0,0-7.2,1,6.038,6.038,0,0,0-1.657,4.419,6.038,6.038,0,0,0,1.657,4.419,6.367,6.367,0,0,0,7.2,1,4.561,4.561,0,0,0,1.914-1.914l4.982,2.9A10.633,10.633,0,0,1,304.051,53a11.549,11.549,0,0,1-5.672,1.43Z"
        transform="translate(-209.871 -30.96)"
        fill="#072635"
      />
      <path
        id="Path_9"
        d="M345.028,44.524h5.337V60.6h-5.337v-1.48a5.663,5.663,0,0,1-4.562,1.928,6.937,6.937,0,0,1-5.386-2.427,8.755,8.755,0,0,1-2.17-6.057,8.755,8.755,0,0,1,2.17-6.057,6.93,6.93,0,0,1,5.386-2.427,5.656,5.656,0,0,1,4.562,1.928v-1.48ZM339.208,55.1a3.58,3.58,0,0,0,4.883,0,3.927,3.927,0,0,0,0-5.08,3.58,3.58,0,0,0-4.883,0,3.927,3.927,0,0,0,0,5.08Z"
        transform="translate(-233.319 -37.609)"
        fill="#072635"
      />
      <path
        id="Path_10"
        d="M379.9,47.639a4.171,4.171,0,0,1,1.8-2.441,5.481,5.481,0,0,1,3.023-.868v5.914a4.628,4.628,0,0,0-3.329.676,3.453,3.453,0,0,0-1.494,3.152v6.654H374.56V44.651H379.9Z"
        transform="translate(-254.427 -37.736)"
        fill="#072635"
      />
      <path
        id="Path_11"
        d="M402.379,54.511q.806,1.961,3.6,1.963A4.1,4.1,0,0,0,408.9,55.35l3.857,2.7a8.314,8.314,0,0,1-6.91,2.989,8.962,8.962,0,0,1-6.54-2.4,8.111,8.111,0,0,1-2.461-6.062A8.3,8.3,0,0,1,405.4,44.06a7.823,7.823,0,0,1,5.948,2.412,8.929,8.929,0,0,1,2.121,8.035H402.384Zm-.064-3.694h6.17a2.853,2.853,0,0,0-3.023-2.249,3.011,3.011,0,0,0-3.152,2.249Z"
        transform="translate(-265.723 -37.599)"
        fill="#072635"
      />
    </g>
  </svg>
);

export const TemperatureIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width="96"
    height="96"
    viewBox="0 0 96 96"
    className={className}
    {...rest}>
    <defs>
      <clipPath id="clip-path">
        <rect id="Rectangle_45" width="31.632" height="56" fill="none" />
      </clipPath>
    </defs>
    <circle id="Ellipse_8" cx="48" cy="48" r="48" fill="#fff" />
    <g id="Group_17" transform="translate(32 20)">
      <g id="Group_16" clipPath="url(#clip-path)">
        <path
          id="Path_26"
          d="M13.707,56A13.706,13.706,0,0,1,7.474,30.086V0H19.941V30.086A13.706,13.706,0,0,1,13.707,56M9.474,2V31.359l-.588.266a11.708,11.708,0,1,0,9.643,0l-.588-.266V2Z"
        />
        <rect
          id="Rectangle_38"
          width="5.025"
          height="44.411"
          transform="translate(11.195 3.921)"
          fill="#f05b66"
        />
        <path
          id="Path_27"
          d="M23.3,42.529a9.6,9.6,0,1,1-9.6-9.6,9.6,9.6,0,0,1,9.6,9.6"
          fill="#f05b66"
        />
        <rect
          id="Rectangle_39"
          width="6.471"
          height="2"
          transform="translate(23.161 0.118)"
        />
        <rect
          id="Rectangle_40"
          width="8.471"
          height="2"
          transform="translate(23.161 5.365)"
        />
        <rect
          id="Rectangle_41"
          width="6.471"
          height="2"
          transform="translate(23.161 26.353)"
        />
        <rect
          id="Rectangle_42"
          width="6.471"
          height="2"
          transform="translate(23.161 10.612)"
        />
        <rect
          id="Rectangle_43"
          width="6.471"
          height="2"
          transform="translate(23.161 21.106)"
        />
        <rect
          id="Rectangle_44"
          width="8.471"
          height="2"
          transform="translate(23.161 15.859)"
        />
      </g>
    </g>
  </svg>
);

export const HeartBeatIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width="96"
    height="96"
    viewBox="0 0 96 96"
    className={className}
    {...rest}>
    <defs>
      <clipPath id="clip-path">
        <rect id="Rectangle_35" width="59.711" height="53.998" fill="none" />
      </clipPath>
    </defs>
    <circle id="Ellipse_8" cx="48" cy="48" r="48" fill="#fff" />
    <g id="Health" transform="translate(18.145 24.001)">
      <g id="Group_13" clipPath="url(#clip-path)">
        <path
          id="Path_16"
          d="M29.855,54,4.951,29.092a16.948,16.948,0,0,1-1.185-1.314l2.01-1.632a14.236,14.236,0,0,0,1,1.112L29.854,50.333,52.926,27.258a14.317,14.317,0,0,0,0-20.247l-.233-.235a14.318,14.318,0,0,0-20.248,0l-2.6,2.6-2.59-2.6A14.337,14.337,0,0,0,7,6.776l-.229.23a14.226,14.226,0,0,0-4.19,10.127H0A16.8,16.8,0,0,1,4.951,5.181l.23-.229a16.925,16.925,0,0,1,23.914,0l.761.761.761-.761a16.906,16.906,0,0,1,23.909,0h0l.233.234a16.906,16.906,0,0,1,0,23.908Z"
          transform="translate(0 0)"
          fill="#072635"
        />
        <path
          id="Path_17"
          d="M8.763,25.277A11.53,11.53,0,0,1,8.763,9l.227-.226a11.513,11.513,0,0,1,16.282,0h0l4.573,4.582,4.582-4.585a11.513,11.513,0,0,1,16.282,0l.212.214a11.509,11.509,0,0,1,.038,16.276l-.021.022L29.855,46.368Z"
          transform="translate(0 0)"
          fill="#f05b66"
        />
        <path
          id="Path_18"
          d="M20.131,30.786l-4.24-13.852-2.785,6.335L.028,23.161V20.573l11.389.108,4.91-11.17,4.466,14.594,2.241-4.154h17.6v2.588H24.578Z"
          transform="translate(0 0)"
          fill="#072635"
        />
      </g>
    </g>
  </svg>
);

export const LungsIcon = ({ className, ...rest }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width="96"
    height="96"
    viewBox="0 0 96 96"
    className={className}
    {...rest}>
    <defs>
      <clipPath id="clip-path">
        <rect id="Rectangle_37" width="53.378" height="56.499" fill="none" />
      </clipPath>
    </defs>
    <circle id="Ellipse_8" cx="48" cy="48" r="48" fill="#fff" />
    <g id="Group_15" transform="translate(21.311 19.75)">
      <g id="Group_14" clipPath="url(#clip-path)">
        <path
          id="Path_19"
          d="M20.783,56.5,6.826,56.468a8.013,8.013,0,0,1-5.191-3.652c-2.027-3.294-2.17-8.5-.427-15.474,4.17-16.681,10.165-22.955,12.549-24.878a8.794,8.794,0,0,1,6.385-2.231l-.367,2.473.184-1.236-.168,1.238a6.431,6.431,0,0,0-4.465,1.7C13.138,16.175,7.62,22,3.634,37.947c-1.552,6.209-1.507,10.9.13,13.56A5.474,5.474,0,0,0,7.248,54H20.783a2.149,2.149,0,0,0,2.146-2.146V29.931h2.5V51.853A4.651,4.651,0,0,1,20.783,56.5"
          transform="translate(0 0)"
          fill="#072635"
        />
        <path
          id="Path_20"
          d="M46.415,56.5H32.6a4.651,4.651,0,0,1-4.646-4.646V29.931h2.5V51.853A2.149,2.149,0,0,0,32.6,54H46.13a5.472,5.472,0,0,0,3.483-2.492c1.638-2.661,1.684-7.35.131-13.56C45.758,22,40.239,16.175,38.051,14.41a6.479,6.479,0,0,0-4.449-1.7l-.367-2.473a8.805,8.805,0,0,1,6.386,2.231c2.384,1.923,8.379,8.2,12.549,24.878,1.743,6.974,1.6,12.181-.427,15.474a8.015,8.015,0,0,1-5.191,3.652Z"
          transform="translate(0 0)"
          fill="#072635"
        />
        <path
          id="Path_21"
          d="M20.767,26.415l-.429-2.463c.127-.026,3.514-.793,3.514-6.812V2.5h-.728V0h3.228V17.14c0,8.21-5.357,9.235-5.585,9.275"
          transform="translate(0 0)"
          fill="#072635"
        />
        <path
          id="Path_22"
          d="M32.774,26.415c-.229-.04-5.586-1.065-5.586-9.275V0h3.229V2.5h-.729V17.14c0,6.13,3.479,6.806,3.514,6.812Z"
          transform="translate(0 0)"
          fill="#072635"
        />
        <path
          id="Path_23"
          d="M21.255,31.084l-1.715-1.03c.1-.171,2.564-4.2,7.191-4.2s7.023,4.04,7.123,4.211l-1.731,1a6.721,6.721,0,0,0-5.392-3.214c-3.476,0-5.456,3.195-5.476,3.228"
          transform="translate(0 0)"
          fill="#072635"
        />
        <path
          id="Path_24"
          d="M21.739,16.348v33.9a2.476,2.476,0,0,1-2.477,2.476H8.487s-6.066.22-4.55-9.538,7.648-24.526,11.934-26.834,5.538-.659,5.868,0"
          transform="translate(0 0)"
          fill="#74cef5"
        />
        <path
          id="Path_25"
          d="M31.644,16.348v33.9a2.476,2.476,0,0,0,2.477,2.476H44.9s6.066.22,4.55-9.538S41.8,18.656,37.512,16.348s-5.538-.659-5.868,0"
          transform="translate(0 0)"
          fill="#74cef5"
        />
      </g>
    </g>
  </svg>
);
