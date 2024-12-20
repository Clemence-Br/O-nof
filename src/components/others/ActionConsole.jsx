import React from "react";

/**
 * ActionConsole component displays a console-like UI element with customizable dimensions and color.
 *
 * @function ActionConsole
 * @param {Object} props - The properties object.
 * @param {React.ReactNode} props.children - The content to be displayed inside the console.
 * @param {string} props.width - The width class for the console.
 * @param {string} props.height - The height class for the console.
 * @param {string} props.color - The color class for the console border.
 * @returns {JSX.Element} The rendered ActionConsole component.
 */
export default function ActionConsole({ children, width, height, color }) {
  return (
    <div
      className={`${width} ${height} m-4 flex flex-col items-center justify-center text-justify bg-gray-600 p-4 rounded border ${color}`}
    >
      <div className="text-white">{children}</div>
    </div>
  );
}
