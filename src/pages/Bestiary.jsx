import React, { useEffect, useState } from "react";
import BackButton from "../components/BackButton.jsx";
import SearchBar from "../components/SearchBar.jsx";
import DropDownList from "../components/DropDownList.jsx";
import AuthorityCategory from "../components/AuthorityCategory.jsx";
import { getAuthoritieLabel } from "../utils/utils.js";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Bestiary() {
  // Only if we do not put a custom bar
  useDocumentTitle("Les institutions");

  const authorities_types = [
    { value: "all", label: "Tous les types" },
    { value: "establishment", label: getAuthoritieLabel("establishment") },
    { value: "university", label: getAuthoritieLabel("university") },
    { value: "rectorate", label: getAuthoritieLabel("rectorate") },
    { value: "HCERES", label: getAuthoritieLabel("HCERES") },
    { value: "DGESIP", label: getAuthoritieLabel("DGESIP") },
  ];

  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState(authorities_types[0].value);

  useEffect(() => {
    handleSearch();
  }, [selectedType]);

  // Use a timer to avoid calling the search function too often when the user is typing the search text
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchText]);

  // Function to handle the search
  const handleSearch = () => {
    setData(
      window.api.selectFromDatabase({
        table: "university_authorities",
        selectedColumns: null,
        condition: [
          {
            column: "name",
            value: searchText,
            comparisonFunction: "searchName",
          },
          selectedType !== "all" && {
            column: "type",
            value: selectedType,
            comparisonFunction: "equalTest",
          },
        ],
      })
    );
  };

  const separateAuthoritiesByTypes = (data) => {
    const authorities = {};
    data.forEach((item) => {
      if (!authorities[item.type]) {
        authorities[item.type] = [];
      }
      authorities[item.type].push(item);
    });
    return authorities;
  };

  const authorities = separateAuthoritiesByTypes(data);

  return (
    <div className="flex flex-col items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/main_window" />
      <SearchBar value={searchText} onChange={setSearchText} />
      <DropDownList
        list={authorities_types}
        value={selectedType}
        onChange={setSelectedType}
      />
      <div className="m-4 grid grid-cols-1 gap-4">
        {Object.keys(authorities).map((type) => (
          <AuthorityCategory type={type} data={authorities[type]} key={type} />
        ))}
      </div>
    </div>
  );
}
