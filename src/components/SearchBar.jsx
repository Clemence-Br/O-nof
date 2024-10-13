import React, { useState, useEffect } from "react";

export default function SearchBar({ searchFunction }) {
  const [searchText, setSearchText] = useState("");

  // Use a timer to avoid calling the search function too often when the user is typing the search text
  useEffect(() => {
    const timer = setTimeout(() => {
      searchFunction(searchText);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchText]);

  return (
    <div className="flex w-2/3 items-center">
      <input
        className="w-full p-2 rounded-lg border-2 border-gray-300"
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search..."
      />
    </div>
  );
}
