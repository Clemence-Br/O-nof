import React from "react";
import { getAuthoritieLabel } from "../utils/utils.js";
import AuthorityBattleItem from "./AuthorityBattleItem.jsx";

export default function AuthorityBattlePanel({ authorities }) {
  const shuffledAuthoritiesId = JSON.parse(
    sessionStorage.getItem("shuffledAuthoritiesId")
  );

  const shuffledAuthorities = shuffledAuthoritiesId.map((id) =>
    authorities.find((authority) => authority.id === id)
  );

  //console.log(shuffledAuthorities);

  return (
    <div className="flex flex-wrap gap-4">
      {shuffledAuthorities.map((authority) => (
        <AuthorityBattleItem
          key={authority.id}
          authority={authority}
          fightId={authorities.indexOf(authority)}
        />
      ))}
    </div>
  );
}
