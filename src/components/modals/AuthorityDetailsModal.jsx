import React from "react";
import { getAuthoritieLabel } from "../../utils/utils.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import TypeTableAndButton from "../others/TypeTableAndButton.jsx";

/**
 * AuthorityDetailsModal component displays detailed information about an authority.
 *
 * @function AuthorityDetailsModal
 * @param {Object} props - The component props.
 * @param {Object} props.authority - The authority object containing details to display.
 * @param {string} props.authority.name - The name of the authority.
 * @param {string} props.authority.type - The type of the authority.
 * @param {string} props.authority.description - The description of the authority.
 * @param {Object} props.authority.damage_coefficient_table - The damage coefficient table of the authority.
 * @param {number} props.authority.damage_coefficient_table.money - The damage coefficient for money type.
 * @param {number} props.authority.damage_coefficient_table.student - The damage coefficient for student type.
 * @param {number} props.authority.damage_coefficient_table.teacher - The damage coefficient for teacher type.
 * @param {number} props.authority.damage_coefficient_table.structure - The damage coefficient for structure type.
 * @param {number} props.authority.damage_coefficient_table.employement_pool - The damage coefficient for employement_pool type.
 * @param {Function} props.setModalDetails - Function to set the modal visibility state.
 * @returns {JSX.Element} The rendered AuthorityDetailsModal component.
 */
export default function AuthorityDetailsModal({ authority, setModalDetails }) {
  return (
    <div className="relative flex flex-col items-center justify-center px-8 py-12 rounded-lg border-2 border-purple-700 bg-gradient-to-br from-zinc-900 to-purple-900">
      <FontAwesomeIcon
        icon={faXmark}
        className="cursor-pointer absolute top-3 right-3 text-purple-700 text-3xl"
        onClick={() => setModalDetails(false)}
      />
      <TypeTableAndButton
        damageCoefficientTable={authority.damage_coefficient_table}
      />
      <h2 className="text-4xl font-bold text-white mb-3 mt-3">
        {authority.name}
      </h2>
      <p className="text-center text-gray-200 text-base sm:text-lg leading-relaxed max-w-xl mb-3 mt-3">
        {authority.description}
      </p>
      <p className="bg-purple-700 text-white font-medium rounded-full px-4 py-2 m-3">
        {getAuthoritieLabel(authority.type)}
      </p>
    </div>
  );
}
