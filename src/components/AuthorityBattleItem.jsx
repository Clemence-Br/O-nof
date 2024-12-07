import React from "react";
import { getAuthoritieLabel } from "../utils/utils.js";
import { useNavigate } from "react-router-dom";

export default function AuthorityBattleItem({ authority, fightId }) {
  const navigate = useNavigate();

  //console.log(authority.defeat);

  const getBackgroundColor = () => {
    switch (authority.defeat) {
      case "waiting_previous":
        return "bg-orange-500 cursor-pointer";
      case "defeaded":
        return "bg-green-500";
      default:
        return "bg-purple-800 cursor-pointer";
    }
  };

  return (
    <div
      className={`${getBackgroundColor()} text-white p-4 rounded-lg`}
      {...(authority.defeat === "defeaded"
        ? {}
        : { onClick: () => navigate(`/game_loop/${fightId}`) })} // If the authority is not defeated, we add a click event to navigate to the fight page
    >
      <h3>{authority.name}</h3>
      <p>{getAuthoritieLabel(authority.type)}</p>
    </div>
  );
}
