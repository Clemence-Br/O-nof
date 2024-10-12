import React from "react";
import { Link } from "react-router-dom";

export default function BackButton({ destination }) {
  return (
    // Back to the previous page
    // Replace the svg tag with a real icon provided by the framework of your choice
    <Link to={destination} className="absolute top-0 left-0 p-4">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 19l-7-7m0 0l7-7m-7 7h18"
        />
      </svg>
    </Link>
  );
}
