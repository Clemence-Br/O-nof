import React from "react";

export default function Checkbox({ label, value, onChange }) {
  return (
    <div className="flex items-center">
      <label form="toogle" className="mr-2 text-white">
        {label}
      </label>
      <input
        type="checkbox"
        id="toggle"
        className="h-5 w-5 rounded-sm border-2 focus:ring-2 focus:ring-opacity-50"
        checked={value}
        onChange={onChange}
      />
    </div>
  );
}
