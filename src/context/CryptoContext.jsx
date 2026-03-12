import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
  
// Create context
export const CryptoContext = createContext();

export const useCrypto = () => useContext(CryptoContext);

export const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);
  const [currency, setCurrency] = useState("usd");
  const [loading, setLoading] = useState(true);
  return (
    <CryptoContext.Provider
      value={{ coins, loading, currency, setCurrency, setCoins, setLoading }}
    >
      {children}
    </CryptoContext.Provider>
  );
};