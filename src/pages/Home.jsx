import React, { useRef, useEffect, useState } from "react";
import { useCrypto } from "../context/CryptoContext";
import MarketChart from "../components/MarketChart";
import Spinner from "../components/Spinner";
import useLocalStorage from "../hooks/useLocalStorage";

const Home = () => {
  const { coins, currency, loading } = useCrypto();
  const chartType = 'bar'; // only bar charts now

  // data fetched once at app level via useFetchCrypto in App

  const [showSpinner, setShowSpinner] = useLocalStorage("ui.showSpinner", false);
  const spinnerStart = useRef(null);
  const [search, setSearch] = useLocalStorage("searchQuery", "");
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current?.focus(); // auto-focus the search input
  }, []);

  useEffect(() => {
    if (loading) {
      spinnerStart.current = Date.now();
      setShowSpinner(true);
    } else if (spinnerStart.current) {
      const elapsed = Date.now() - spinnerStart.current;
      const remaining = Math.max(0, 500 - elapsed);
      const t = setTimeout(() => setShowSpinner(false), remaining);
      return () => clearTimeout(t);
    } else {
      setShowSpinner(false);
    }
  }, [loading]);

  const filteredCoins = coins.filter((coin) => {
    const q = search.toLowerCase();
    return (
      coin.name.toLowerCase().includes(q) || coin.symbol?.toLowerCase().includes(q)
    );
  });


  const currencySymbol = (c) => {
    switch ((c || "").toLowerCase()) {
      case "usd":
        return "$";
      case "eur":
        return "€";
      case "gbp":
        return "£";
      case "jpy":
        return "¥";
      case "php":
        return "₱";
      default:
        return c;
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-200 p-4 app-content">
      <h1 className="text-4xl font-display font-bold mb-4 text-crypto-500">Crypto Pulse</h1>

      <input
        type="text"
        ref={searchRef}
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-md mb-4 bg-[#031b3f] border border-blue-700/75 text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-crypto-300"
      />

      {showSpinner ? (
        <Spinner />
      ) : coins.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoins.map((coin) => {
            const change = coin.price_change_percentage_24h ?? 0;
            const isPositive = change > 0;
            const arrow = change === 0 ? "→" : isPositive ? "▲" : "▼";
            const changeText = coin.price_change_percentage_24h != null ? `${arrow} ${Math.abs(change).toFixed(2)}%` : "N/A";
            const changeClass = isPositive || change === 0 ? "text-emerald-400 font-semibold" : "text-rose-500 font-semibold";

            return (
              <div
                key={coin.id}
                className="card p-5 rounded-xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 border border-slate-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {coin.image && (
                      <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full object-contain bg-slate-800 p-1" />
                    )}
                    <div>
                      <h2 className="text-lg font-semibold">{coin.name}</h2>
                      <span className="text-sm text-slate-400">{coin.symbol?.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
                <p className={isPositive ? "text-emerald-200 text-sm mb-2" : change === 0 ? "text-slate-400 text-sm mb-2" : "text-rose-300 text-sm mb-2"}>
                  Market Cap: {coin.market_cap?.toLocaleString()}
                </p>
                <div className="flex items-center justify-between">
                  <p className={isPositive ? "text-emerald-300 text-base font-medium" : change === 0 ? "text-slate-200 text-base font-medium" : "text-rose-400 text-base font-medium"}>
                    {currencySymbol(currency)}{coin.current_price.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        isPositive
                          ? "w-4 h-4 rounded-full bg-emerald-500"
                          : change === 0
                          ? "w-4 h-4 rounded-full bg-slate-400"
                          : "w-4 h-4 rounded-full bg-rose-500"
                      }
                      aria-label={
                        change === 0
                          ? "no change"
                          : isPositive
                          ? "price up"
                          : "price down"
                      }
                      title={
                        change === 0
                          ? "No price change"
                          : isPositive
                          ? "Price is up"
                          : "Price is down"
                      }
                    />
                    <span className={changeClass}>{changeText}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">Market Overview</h2>
        </div>
        <MarketChart chartType="bar" />
      </div>
    </div>
  );
};

export default Home;