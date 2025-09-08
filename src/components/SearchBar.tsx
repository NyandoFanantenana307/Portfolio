import React from "react";

type SearchProps = {
    name: string,
    onSearch : (value: string) => void
}


function SearchBar({ name, onSearch }: SearchProps) {
    return (
      <div className="flex items-center justify-center p-4">
        <input
          type="text"
          placeholder={name}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full max-w-md p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    );
  }
  

export default SearchBar;
