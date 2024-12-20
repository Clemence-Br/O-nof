import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

/**
 * BackButton component renders a link that navigates to the specified destination.
 *
 * @function BackButton
 * @param {Object} props - The component props.
 * @param {string} props.destination - The path to navigate to when the button is clicked.
 * @returns {JSX.Element} The rendered BackButton component.
 */
export default function BackButton({ destination }) {
  return (
    // Back to the previous page
    <Link to={destination} className="absolute top-0 left-0 p-8">
      <FontAwesomeIcon icon={faArrowLeft} className="text-white text-4xl" />
    </Link>
  );
}
