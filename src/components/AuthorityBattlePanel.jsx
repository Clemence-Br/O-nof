import React from "react";
import { getAuthoritieLabel } from "../utils/utils.js";
import AuthorityBattleItem from "./AuthorityBattleItem.jsx";

export default function AuthorityBattlePanel({ authorities }) {
  return (
    <div className="flex flex-wrap gap-4">
      {authorities.map((authority) => (
        <AuthorityBattleItem
          key={authority.id}
          authority={authority}
          fightId={authorities.indexOf(authority)}
        />
      ))}
    </div>
  );
}
