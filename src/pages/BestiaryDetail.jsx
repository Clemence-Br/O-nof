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
    <div className="flex flex-col items-center justify-center min-h-screen max-h-screen bg-zinc-950 px-4 py-6">
      <BackButton destination="/bestiary" />
      <h2 className="text-4xl font-bold text-white mb-3 mt-3">
        {data[0].name}
      </h2>
      <p className="text-center text-gray-200 text-base sm:text-lg leading-relaxed max-w-xl mb-3 mt-3">
        {data[0].description}
      </p>
      <div className="flex items-center">
        <label className="inline-block bg-purple-700 text-white font-medium rounded-full px-4 py-2 m-3">
          {getAuthoritieLabel(data[0].type)}
        </label>
        <p className="text-white">{data[0].image}</p>
      </div>
    </div>
  );
}
