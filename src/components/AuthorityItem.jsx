import React from "react";

export default function AuthorityItem({ item }) {
  return (
    <div className="bg-purple-700 p-4 m-4 rounded">
      {/* Display the image of the authority */}
      {/* <img
        src={require(`../assets/images/authorities/${item.logo}`).default}
        alt={item.name}
        className="w-32 h-32 object-cover rounded-full"
      /> */}
      <p className="text-white">{item.image}</p>
      <p className="text-white">{item.type}</p>
      <p className="text-white">{item.name}</p>
      <p className="text-white">{item.description}</p>
    </div>
  );
}
