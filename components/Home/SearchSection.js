import React from "react";
import InputItem from "./InputItem";

function SearchSection() {
  return (
    <div className="p-2 md:p-4 border-1 rounded-xl">
      <p className="text-[20px] font-bold">Get a ride</p>
      <InputItem type="source" />
      <InputItem type="sources" />
      <button className="p-3 bg-black w-full mt-5 text-white rounded-lg">
        Search
      </button>
    </div>
  );
}

export default SearchSection;
