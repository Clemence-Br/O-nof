import React from "react";
import { useNavigate } from "react-router-dom";

export default function AuthorityItem({ item }) {
  const navigate = useNavigate();
  const formatDescription = (description) => {
    return description.length > 100
      ? `${description.substring(0, 100)}...`
      : description;
  };

  return (
    <div
      onClick={() => navigate(`/bestiary/${item.id}`)}
      className="bg-purple-700 rounded-lg hover:-translate-y-2 transform transition duration-300"
    >
      {/* Display the image of the authority */}
      {/* <img
        src={require(`../assets/images/authorities/${item.logo}`).default}
        alt={item.name}
        className="w-32 h-32 object-cover rounded-full"
      /> */}
      <div className="p-4 flex items-center">
        <p className="text-white">{item.id}</p>
        <p className="text-white">{item.image}</p>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-200">{item.name}</h3>
        <p className="text-gray-200 text-sm mt-2">
          {formatDescription(item.description)}
        </p>
      </div>
    </div>
  );
}
