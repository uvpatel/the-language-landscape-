import React from "react";

interface AnimatedPlusMinusIconProps {
  isOpen: boolean;
  className?: string;
  size?: number;
}

/** Morphing plus/minus SVG icon using compositor-only transform and opacity. */
export function AnimatedPlusMinusIcon({
  isOpen,
  className = "",
  size = 14,
}: AnimatedPlusMinusIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`icon-plus-minus shrink-0 ${className}`}
      data-open={isOpen ? "true" : "false"}
    >
      <path
        d="M3 8H13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8 3V13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="icon-plus-minus-vertical"
      />
    </svg>
  );
}

interface AnimatedChevronIconProps {
  isOpen?: boolean;
  className?: string;
  size?: number;
}

/** Rotating chevron icon driven by `isOpen` or an ancestor `[aria-expanded="true"]`. */
export function AnimatedChevronIcon({
  isOpen,
  className = "",
  size = 13,
}: AnimatedChevronIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`icon-chevron shrink-0 ${className}`}
      data-open={isOpen === undefined ? undefined : isOpen ? "true" : "false"}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface AnimatedArrowDownIconProps {
  className?: string;
  size?: number;
}

/** Ambient floating downward arrow cue for scroll affordances. */
export function AnimatedArrowDownIcon({
  className = "",
  size = 14,
}: AnimatedArrowDownIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`icon-float-y shrink-0 ${className}`}
    >
      <path
        d="M8 3V13M8 13L4.25 9.25M8 13L11.75 9.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface AnimatedCheckIconProps {
  className?: string;
  size?: number;
}

/** Line-drawing checkmark icon for completion feedback. */
export function AnimatedCheckIcon({
  className = "",
  size = 14,
}: AnimatedCheckIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`icon-check-enter shrink-0 ${className}`}
    >
      <path
        d="M3.25 8.5L6.5 11.75L12.75 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="icon-check-path"
      />
    </svg>
  );
}
