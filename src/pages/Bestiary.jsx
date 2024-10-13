import React, { useState } from "react";
import BackButton from "../components/BackButton.jsx";
import SearchBar from "../components/SearchBar.jsx";
import AuthorityItem from "../components/AuthorityItem.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Bestiary() {
  // Only if we do not put a custom bar
  useDocumentTitle("Bestiary");

  const [data, setData] = useState([]);

  // Function to handle the search
  const handleSearch = (text) => {
    setData(
      window.api.selectFromDatabase({
        table: "university_authorities",
        selectedColumns: null,
        condition: [
          { column: "name", value: text, comparisonFunction: "searchName" },
        ],
      })
    );
  };

  return (
    <div className="flex flex-col items-center min-h-screen max-h-screen bg-zinc-950">
      <BackButton destination="/main_window" />
      <SearchBar searchFunction={handleSearch} />
      {/* Here we will put the bestiary */}
      {data?.map((item) => (
        <AuthorityItem item={item} key={item.id} />
      ))}
      {/* {data?.map((item) => (
        <div className="bg-purple-700 p-4 m-4 rounded" key={item.id}>
          <p className="text-white">{item.id}</p>
          <p className="text-white">{item.name}</p>
          <p className="text-white">{item.type}</p>
          <p className="text-white">{item.image}</p>
          <p className="text-white">{item.description}</p>
        </div>
      ))} */}
    </div>
  );
}
