import React, { useState } from "react";

export default function SortDropdown() {
  const [sortOption, setSortOption] = useState("");

  const handleChange = (e) => {
    setSortOption(e.target.value);
  };

  return (
    <div className="sort-dropdown" style={{ display: "flex", alignItems: "center",marginTop: "-60px" }}>
      <label htmlFor="sortSelect" style={{ marginRight: "8px" }}>Sort by:</label>
      <select
        id="sortSelect"
        value={sortOption}
        onChange={handleChange}
        style={{ padding: "3px 4px", borderRadius: "4px" }}
      >
        
        <option value="best-selling">Best Selling</option>
        <option value="new-arrival">New Arrival</option>
        <option value="low-to-high">Price: Low to High</option>
        <option value="high-to-low">Price: High to Low</option>
      </select>
    </div>
  );
}
