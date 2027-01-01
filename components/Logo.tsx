type LogoProps = {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
  inverted?: boolean;
};

export function LogoMark({
  className = "h-11 w-11",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const fill = inverted ? "#FAF7F2" : "#0A2540";
  const lotus = inverted ? "#F8BBD0" : "#E91E63";
  const lotusDeep = inverted ? "#F48FB1" : "#C2185B";

  return (
    <svg
      className={className}
      viewBox="0 0 88 108"
      role="img"
      aria-label="Petite Pelican P monogram with golf ball, tee, and lotus"
    >
      <title>Petite Pelican</title>
      <path
        fill={fill}
        d="M16 6h26.2C59.4 6 72 16.2 72 31.4 72 46.4 59.6 56.6 42.4 56.6H30.6V84H16V6Zm14.6 13.4v23.4h11.2c8.6 0 14-4.8 14-11.7 0-7-5.4-11.7-14.2-11.7H30.6Z"
      />
      <circle cx="50.4" cy="31.6" r="9.2" fill="#F7F4EE" stroke={fill} strokeWidth="1.5" />
      <circle cx="47.4" cy="29.2" r="1.25" fill="#D5CFC4" />
      <circle cx="53.2" cy="29.6" r="1.25" fill="#D5CFC4" />
      <circle cx="50.3" cy="34.6" r="1.25" fill="#D5CFC4" />
      <path
        fill={fill}
        d="M48.2 40.4h4.4l1.5 9.4c.2 1.3-.8 2.4-2.1 2.4h-3.2c-1.3 0-2.3-1.1-2.1-2.4l1.5-9.4Z"
      />
      <g transform="translate(44 86)">
        <ellipse cx="0" cy="10" rx="18" ry="5.2" fill={lotus} opacity="0.28" />
        <path fill={lotusDeep} d="M0 12c-3.4-8.6-3.2-16.4 0-22 3.2 5.6 3.4 13.4 0 22Z" />
        <path fill={lotus} d="M0 12c-8.8-5.4-13.8-12.2-14.6-19.4 7.2 2.2 12.2 7.6 14.6 19.4Z" />
        <path fill={lotus} d="M0 12c8.8-5.4 13.8-12.2 14.6-19.4-7.2 2.2-12.2 7.6-14.6 19.4Z" />
        <path fill={lotusDeep} d="M0 12c-12.4-2.2-19.4-7.2-22.2-13.8 8.2.4 15.4 4.8 22.2 13.8Z" />
        <path fill={lotusDeep} d="M0 12c12.4-2.2 19.4-7.2 22.2-13.8-8.2.4-15.4 4.8-22.2 13.8Z" />
        <path fill={lotus} d="M-16 12.4c6.2 3.6 12.2 5 16 5 3.8 0 9.8-1.4 16-5-5.4 5.8-11 8.4-16 8.4s-10.6-2.6-16-8.4Z" />
      </g>
    </svg>
  );
}

export function Logo({
  className = "",
  markClassName = "h-12 w-10",
  showWordmark = true,
  inverted = false,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClassName} inverted={inverted} />
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-sans text-[12px] font-semibold tracking-[0.1em] sm:text-[15px] sm:tracking-[0.14em] ${
              inverted ? "text-cream" : "text-navy"
            }`}
          >
            PETITE PELICAN
          </span>
          <span
            className={`mt-1 font-sans text-[10px] font-medium tracking-[0.28em] ${
              inverted ? "text-cream/75" : "text-pink"
            }`}
          >
            JUNIOR GIRLS
          </span>
        </span>
      ) : null}
    </span>
  );
}
