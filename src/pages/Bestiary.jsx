import React from "react";
import BackButton from "../components/BackButton.jsx";
import SearchBar from "../components/SearchBar.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Bestiary() {
  // Only if we do not put a custom bar
  useDocumentTitle("Bestiary");

  // Function to handle the search
  const handleSearch = (text) => {
    for (let i = 0; i < 5; i++) {
      console.log(text);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen max-h-screen bg-zinc-950">
      <BackButton destination="/main_window" />
      <SearchBar searchFunction={handleSearch} />
    </div>
  );
}
