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
      className="bg-purple-700 p-4 rounded cursor-pointer"
    >
      {/* Display the image of the authority */}
      {/* <img
        src={require(`../assets/images/authorities/${item.logo}`).default}
        alt={item.name}
        className="w-32 h-32 object-cover rounded-full"
      /> */}
      <p className="text-white">{item.id}</p>
      <p className="text-white">{item.image}</p>
      <p className="text-white">{item.name}</p>
      <p className="text-white">{formatDescription(item.description)}</p>
    </div>
  );
}
