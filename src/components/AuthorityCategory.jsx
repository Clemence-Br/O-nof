import React from "react";
import AuthorityItem from "./AuthorityItem.jsx";
import { getAuthoritieLabel } from "../utils/utils.js";

export default function AuthorityCategory({ type, data, handleItemClick }) {
  return (
    <div className="p-4 border-2 border-sky-500 rounded">
      <h2 className="text-white font-bold text-2xl text-center">
        {getAuthoritieLabel(type)}
      </h2>
      <div className="p-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((item) => (
          <AuthorityItem
            item={item}
            handleItemClick={handleItemClick}
            key={item.id}
          />
        ))}
      </div>
    </div>
  );
}
