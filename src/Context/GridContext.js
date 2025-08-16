// GridContext.js
import React, { createContext, useContext, useState } from "react";

const GridContext = createContext();

export const useGrid = () => useContext(GridContext);

export const GridProvider = ({ children }) => {
  const [columns, setColumns] = useState(4); // default is 2

  return (
    <GridContext.Provider value={{ columns, setColumns }}>
      {children}
    </GridContext.Provider>
  );
};
