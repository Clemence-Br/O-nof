import React from "react";
import { useNavigate } from "react-router-dom";

export default function AuthorityItem({ item, handleItemClick }) {
  const navigate = useNavigate();
  const formatDescription = (description) => {
    return description.length > 100
      ? `${description.substring(0, 100)}...`
      : description;
  };

  return (
    <div
      //onClick={() => navigate(`/bestiary/${item.id}`)}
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
