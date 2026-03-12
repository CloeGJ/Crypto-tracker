import React, { useState } from "react";
import { useCrypto } from "../context/CryptoContext";
import MarketChart from "../components/MarketChart";
import Spinner from "../components/Spinner";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const Analysis = () => {
  const { coins } = useCrypto();

  const topCoin = coins[0];
  const avgPrice =
    coins.length === 0
      ? 0
      : Math.round(
          coins.reduce((sum, c) => sum + (c.current_price || 0), 0) / coins.length
        );
  const { currency } = useCrypto();
  const [chartType, setChartType] = useState('bar');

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
      <h1 className="text-3xl font-display font-semibold mb-4 text-crypto-500">Market Analysis</h1>

      {coins.length === 0 ? (
        <div className="card p-4">
          <Spinner message="Loading market data…" />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card p-4 border-l-4 border-crypto-500">
            <h2 className="text-xl font-semibold">Summary</h2>
            <p>Top coin: {topCoin?.name} ({topCoin?.symbol?.toUpperCase()})</p>
            <p>Top price: {currencySymbol(currency)}{topCoin?.current_price?.toLocaleString()}</p>
            <p>Average price (approx): {avgPrice}</p>
            <p>Total coins loaded: {coins.length}</p>
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold">Top 10 — Current Prices</h2>
              <div className="flex items-center gap-2">
                <button
                  aria-pressed={chartType === 'bar'}
                  onClick={() => setChartType('bar')}
                  className={
                    (chartType === 'bar'
                      ? 'px-3 py-1 rounded-md bg-crypto-500 text-black text-sm shadow-sm'
                      : 'px-3 py-1 rounded-md bg-transparent border border-slate-600 text-slate-300 text-sm hover:bg-slate-700/40')
                  }
                >
                  Bar
                </button>

                <button
                  aria-pressed={chartType === 'line'}
                  onClick={() => setChartType('line')}
                  className={
                    (chartType === 'line'
                      ? 'px-3 py-1 rounded-md bg-crypto-500 text-black text-sm shadow-sm'
                      : 'px-3 py-1 rounded-md bg-transparent border border-slate-600 text-slate-300 text-sm hover:bg-slate-700/40')
                  }
                >
                  Line
                </button>
              </div>
            </div>
            <div style={{ height: 360 }}>
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ? (
                  <BarChart data={coins.map((c) => ({ name: c.symbol?.toUpperCase(), price: c.current_price }))}>
                    <XAxis dataKey="name" stroke="#60a5fa" />
                    <YAxis stroke="#60a5fa" />
                    <Tooltip formatter={(value) => value?.toLocaleString()} />
                    <Bar dataKey="price" fill="#3b82f6" />
                  </BarChart>
                ) : (
                  <LineChart data={coins.map((c) => ({ name: c.symbol?.toUpperCase(), price: c.current_price }))}>
                    <XAxis dataKey="name" stroke="#93c5fd" />
                    <YAxis stroke="#93c5fd" />
                    <Tooltip formatter={(value) => value?.toLocaleString()} />
                    <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <MarketChart />
        </div>
      )}
    </div>
  );
};

export default Analysis;