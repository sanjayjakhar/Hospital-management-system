import React, { useState } from "react";
import "./Searchbar.css";
import { IoIosSearch } from "react-icons/io";
import Button from "../Button/Button";

const Searchbar = ({ onSearch, onSearchClick, hideButton }) => {
  const [search, setSearch] = useState("");

  const onClick = () => {
    onSearchClick(search);
  };

  const handleInput = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value);
  };

  return (
    <div className="searchbar">
      <input
        className="searchinput"
        type="text"
        value={search}
        onChange={handleInput}
        placeholder="Search here"
      />

      {/* {!hideButton && (
        <button className="searchbutton" onClick={onClick}>
          <IoIosSearch />
        </button>
      )} */}
    </div>
  );
};

export default Searchbar;
