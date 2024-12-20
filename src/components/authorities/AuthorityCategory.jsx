import React from "react";
import AuthorityItem from "./AuthorityItem.jsx";
import { getAuthoritieLabel } from "../../utils/utils.js";

/**
 * AuthorityCategory component renders a category of authorities with a title and a list of items.
 *
 * @function AuthorityCategory
 * @param {Object} props - The component props.
 * @param {string} props.type - The type of authority category.
 * @param {Object[]} props.data - The array of authority items to display.
 * @param {string} props.data.id - The unique identifier of the authority item.
 * @param {string} props.data.name - The name of the authority item.
 * @param {string} props.data.description - The description of the authority item.
 * @param {Function} props.handleItemClick - The function to handle item click events.
 * @returns {JSX.Element} The rendered AuthorityCategory component.
 */
export default function AuthorityCategory({ type, data, handleItemClick }) {
  return (
    <div className="p-4 border-2 border-sky-500 rounded-lg">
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
