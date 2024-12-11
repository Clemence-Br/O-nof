import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function BackButton({ destination }) {
  return (
    // Back to the previous page
    <Link to={destination} className="absolute top-0 left-0 p-4">
      <FontAwesomeIcon icon={faArrowLeft} className="text-white text-3xl" />
    </Link>
  );
}
