import React from "react";

export default function Modal({ children }) {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-gray-900 bg-opacity-50 flex justify-center items-center">
      {children}
    </div>
  );
}
