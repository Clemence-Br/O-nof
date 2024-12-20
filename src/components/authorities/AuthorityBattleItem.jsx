import React from "react";
import { getAuthoritieLabel } from "../../utils/utils.js";
import { useNavigate } from "react-router-dom";

/**
 * AuthorityBattleItem component renders a battle item with specific styles and navigation behavior based on the authority's defeat status.
 *
 * @function AuthorityBattleItem
 * @param {Object} props - The component props.
 * @param {Object} props.authority - The authority object containing details about the authority.
 * @param {string} props.authority.name - The name of the authority.
 * @param {string} props.authority.type - The type of the authority.
 * @param {string} props.authority.defeat - The defeat status of the authority.
 * @param {string} props.fightId - The ID of the fight.
 *
 * @returns {JSX.Element} The rendered AuthorityBattleItem component.
 */
export default function AuthorityBattleItem({ authority, fightId }) {
  const navigate = useNavigate();

  console.log(authority.defeat);

  /**
   * Determines the background color and cursor style based on the authority's defeat status.
   *
   * @returns {string} A string representing the CSS classes for background color and cursor style.
   */
  const getBackgroundColor = () => {
    switch (authority.defeat) {
      case "waiting_previous":
        return "bg-orange-500 cursor-pointer";
      case "failed":
        return "bg-red-500 cursor-pointer";
      case "defeaded":
        return "bg-green-500";
      default:
        return "bg-purple-800 cursor-pointer";
    }
  };

  return (
    <div
      className={`flex flex-col justify-center items-center ${getBackgroundColor()} text-white p-4 rounded-lg`}
      {...(authority.defeat === "defeaded"
        ? {}
        : { onClick: () => navigate(`/game_loop/${fightId}`) })} // If the authority is not defeated, we add a click event to navigate to the fight page
    >
      <h3 className="font-bold">{authority.name}</h3>
      <p className="italic">{getAuthoritieLabel(authority.type)}</p>
    </div>
  );
}
