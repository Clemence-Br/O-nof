import React from "react";
import { getAuthoritieLabel } from "../utils/utils.js";
import AuthorityBattleItem from "./AuthorityBattleItem.jsx";

/**
 * AuthorityBattlePanel component renders a list of AuthorityBattleItem components
 * based on the shuffled authorities' IDs stored in sessionStorage.
 *
 * @param {Object} props - The component props.
 * @param {Object[]} props.authorities - The list of authority objects.
 * @param {string} props.authorities.id - The unique identifier for each authority.
 * @param {string} props.authorities.name - The name of the authority.
 * @param {string} props.authorities.type - The type of the authority.
 * @param {string} props.authorities.defeat - The defeat status of the authority.
 *
 * @returns {JSX.Element} The rendered component.
 */
export default function AuthorityBattlePanel({ authorities }) {
  const shuffledAuthoritiesId = JSON.parse(
    sessionStorage.getItem("shuffledAuthoritiesId")
  );

  const shuffledAuthorities = shuffledAuthoritiesId.map((id) =>
    authorities.find((authority) => authority.id === id)
  );

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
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
