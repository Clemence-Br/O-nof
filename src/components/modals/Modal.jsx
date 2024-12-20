import React from "react";

/**
 * Modal component that renders its children inside a centered, fixed overlay.
 *
 * @function Modal
 * @param {Object} props - The properties object.
 * @param {React.ReactNode} props.children - The content to be displayed inside the modal.
 * @returns {JSX.Element} The rendered modal component.
 *
 * @example <caption>Example usage of Modal component.</caption>
 * <Modal>
 *  <p>Modal content</p>
 * </Modal>
 */
export default function Modal({ children }) {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-gray-900 bg-opacity-50 flex justify-center items-center">
      {children}
    </div>
  );
}
