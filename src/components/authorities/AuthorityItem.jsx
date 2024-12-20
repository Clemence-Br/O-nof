import React from "react";

/**
 * AuthorityItem component renders an item with a clickable area.
 *
 * @function AuthorityItem
 * @param {Object} props - The component props.
 * @param {Object} props.item - The item to be displayed.
 * @param {string} props.item.id - The unique identifier of the item.
 * @param {string} props.item.name - The name of the item.
 * @param {string} props.item.description - The description of the item.
 * @param {Function} props.handleItemClick - The function to handle item click events.
 * @returns {JSX.Element} The rendered AuthorityItem component.
 */
export default function AuthorityItem({ item, handleItemClick }) {
  const formatDescription = (description) => {
    return description.length > 100
      ? `${description.substring(0, 100)}...`
      : description;
  };

  return (
    <div
      onClick={() => handleItemClick(item.id)}
      className="cursor-pointer bg-purple-700 rounded-lg hover:-translate-y-2 transform transition duration-300"
    >
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-200">{item.name}</h3>
        <p className="text-gray-200 text-sm mt-2">
          {formatDescription(item.description)}
        </p>
      </div>
    </div>
  );
}
