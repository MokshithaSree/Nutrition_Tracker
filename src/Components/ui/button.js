import React from "react";

export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-md font-medium bg-sky-500 text-white hover:bg-sky-600 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
