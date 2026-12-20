import { useId } from "react";
import moonPhoto from "../assets/moon.png";

export default function MoonDisc({
  fraction,
  movement,
  className = "moon-disc"
}) {

  const filterId = useId();

  if (fraction == null) return null;

  const litSide = movement === "waxing" ? 1 : 0;

  const disc = `
    M 50 0
    A 50 50 0 1 1 50 100
    A 50 50 0 1 1 50 0
    Z
  `;

  const curveWidth = 50 * Math.abs(2 * fraction - 1);

  const curveDirection =
    fraction >= 0.5 ? litSide : 1 - litSide;

  const litArea = `
    M 50 0
    A 50 50 0 0 ${litSide} 50 100
    A ${curveWidth} 50 0 0 ${curveDirection} 50 0
    Z
  `;

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <filter
          id={filterId}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      <image
        href={moonPhoto}
        width="100"
        height="100"
      />

      <path
        d={`${disc} ${litArea}`}
        fill="#000"
        fillOpacity={0.9}
        fillRule="evenodd"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}