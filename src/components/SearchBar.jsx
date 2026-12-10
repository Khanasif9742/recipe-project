// import React, { useState } from "react";
// import "./Styles/SearchBar.css";

// const SearchBar = ({ onSearch }) => {
//   const [query, setQuery] = useState("");

  

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//   };
//   if(query.trim() === "") return;


//   onSearch(query);
  
 
//   return (
//     <form className="search-bar" onSubmit={handleSubmit}>
//       <input className="input"
//         type="text"
//         placeholder="Search recipe..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//       />

//       <button  className="btn" type="submit">
//         Search
//       </button>
//     </form>
//   );
// };

// export default SearchBar;

import React, { useState } from "react";
import "./Styles/SearchBar.css";

const SearchBar = ({ onSearch ,onClear }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (query.trim() === "") {
      return;
    }

    onSearch(query);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Search recipe..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button className="btn" type="submit">
        Search
      </button>
      {
        query && (
          <button className="clear-btn" type="button" onClick={handleClear}>
            X
          </button>
        ) 
      }
    </form>
  );
};

export default SearchBar;