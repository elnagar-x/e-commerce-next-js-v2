import React from "react";

export default function Searchbar() {
 // 'Auth' matches the key in en.json

  return (
    <>
      <input
        type="text"
        placeholder="search"
        className="border rounded-lg p-1 border-gray-400"
      />
    </>
  );
}
