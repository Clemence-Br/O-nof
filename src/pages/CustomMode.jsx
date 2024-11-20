import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  getInstancesAndCards,
  getDifficultyFromCustomCriteria,
} from "../utils/utils.js";
import BackButton from "../components/BackButton.jsx";

export default function CustomMode() {
  const [moneyCriteria, setMoneyCriteria] = useState(50);
  const [studentCriteria, setStudentCriteria] = useState(50);
  const [employmentAreaCriteria, setEmploymentAreaCriteria] = useState(50);
  const [infrastructureCriteria, setInfrastructureCriteria] = useState(50);
  const [teacherCriteria, setTeacherCriteria] = useState(50);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <BackButton destination="/game_mode" />

      <div className="flex flex-col p-4">
        <label htmlFor="moneyCriteria" className="font-bold text-white">
          Budget
        </label>
        <div className="flex flex-row items-center">
          <input
            id="moneyCriteria"
            type="range"
            value={moneyCriteria}
            onChange={(e) => setMoneyCriteria(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-white">{moneyCriteria}</p>
        </div>
      </div>

      <div className="flex flex-col p-4">
        <label htmlFor="studentCriteria" className="font-bold text-white">
          Nombre d'étudiant
        </label>
        <div className="flex flex-row items-center">
          <input
            id="studentCriteria"
            type="range"
            value={studentCriteria}
            onChange={(e) => setStudentCriteria(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-white">{studentCriteria}</p>
        </div>
      </div>

      <div className="flex flex-col p-4">
        <label
          htmlFor="employmentAreaCriteria"
          className="font-bold text-white"
        >
          Bassin d'emploi
        </label>
        <div className="flex flex-row items-center">
          <input
            id="employmentAreaCriteria"
            type="range"
            value={employmentAreaCriteria}
            onChange={(e) => setEmploymentAreaCriteria(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-white">{employmentAreaCriteria}</p>
        </div>
      </div>

      <div className="flex flex-col p-4">
        <label
          htmlFor="infrastructureCriteria"
          className="font-bold text-white"
        >
          Niveau d'infrastructure
        </label>
        <div className="flex flex-row items-center">
          <input
            id="infrastructureCriteria"
            type="range"
            value={infrastructureCriteria}
            onChange={(e) => setInfrastructureCriteria(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-white">{infrastructureCriteria}</p>
        </div>
      </div>

      <div className="flex flex-col p-4">
        <label htmlFor="teacherCriteria" className="font-bold text-white">
          Nombre d'enseignant
        </label>
        <div className="flex flex-row items-center">
          <input
            id="teacherCriteria"
            type="range"
            value={teacherCriteria}
            onChange={(e) => setTeacherCriteria(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-white">{teacherCriteria}</p>
        </div>
      </div>

      <Link
        to="/game_loop/0"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8"
        onClick={() => {
          sessionStorage.setItem(
            "gameModeData",
            JSON.stringify(
              getInstancesAndCards({
                degree: JSON.parse(sessionStorage.getItem("gameModeCriteria"))
                  .degree,
                specialty: JSON.parse(
                  sessionStorage.getItem("gameModeCriteria")
                ).specialty,
                difficulty: getDifficultyFromCustomCriteria({
                  moneyCriteria,
                  studentCriteria,
                  employmentAreaCriteria,
                  infrastructureCriteria,
                  teacherCriteria,
                }),
              })
            )
          );
          sessionStorage.removeItem("gameModeCriteria");

          // console.log(JSON.parse(sessionStorage.getItem("gameModeData")));
        }}
      >
        Jouer
      </Link>
    </div>
  );
}
