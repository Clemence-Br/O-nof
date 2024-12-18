import React from "react";

/**
 * ActionConsole component displays a console-like UI element with a given action text.
 *
 * @param {Object} props - The properties object.
 * @param {string} props.actionText - The text to be displayed inside the console.
 * @returns {JSX.Element} The rendered ActionConsole component.
 */
export default function ActionConsole({ children, width, height }) {
  return (
    <div
      className={`${width} ${height} h-28 m-4 flex flex-col items-center justify-center text-justify bg-gray-600 p-4 rounded border border-purple-500`}
    >
      <div className="text-white">{children}</div>
    </div>
  );
}
