import React from "react";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import { getAuthoritieLabel } from "../utils/utils.js";

export default function BestiaryDetail() {
  const { bestiaryId } = useParams();
  const data = window.api.selectFromDatabase({
    table: "university_authorities",
    selectedColumns: null,
    condition: [
      {
        column: "id",
        value: bestiaryId,
        comparisonFunction: "equalTest",
      },
    ],
  });
  return (
    <div className="flex flex-col items-center min-h-screen max-h-screen bg-zinc-950">
      <BackButton destination="/bestiary" />
      <h2 className="text-white">{data[0].name}</h2>
      <p className="text-white">{data[0].image}</p>
      <p className="text-white">{getAuthoritieLabel(data[0].type)}</p>
      <p className="text-white">{data[0].description}</p>
    </div>
  );
}
