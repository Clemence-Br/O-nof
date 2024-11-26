import React from "react";
import { getAuthoritieLabel } from "../utils/utils.js";
import { useNavigate } from "react-router-dom";

export default function AuthorityBattleItem({ authority, fightId }) {
  const navigate = useNavigate();
  return (
    <div
      className={`${
        authority.defeat ? "bg-green-500" : "cursor-pointer bg-purple-800"
      } text-white p-4 rounded-lg`}
      {...(authority.defeat
        ? {}
        : { onClick: () => navigate(`/game_loop/${fightId}`) })} // If the authority is not defeated, we add a click event to navigate to the fight page
    >
      <h3>{authority.name}</h3>
      <p>{getAuthoritieLabel(authority.type)}</p>
    </div>
  );
}
