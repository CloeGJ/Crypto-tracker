import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCrypto } from "../context/CryptoContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import Spinner from "./Spinner";

const MarketChart = ({ chartType = 'line' }) => {
  const { currency } = useCrypto();
  const [data, setData] = useState([]);
  const [chartData, setChartData] = useState([]); // merged for multi-line
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchMarket = async () => {
      setLoading(true);
      setError(null);
      try {
        // Single request: fetch top 10 markets with sparkline to avoid many per-coin calls
        const res = await axios.get(`https://api.coingecko.com/api/v3/coins/markets`, {
          params: {
            vs_currency: currency || "usd",
            order: "market_cap_desc",
            per_page: 10,
            page: 1,
            sparkline: true,
            price_change_percentage: "24h",
          },
        });

        // sparkline_in_7d.price contains many points (7d). We'll take last 24 points as 24h approximation.
        const prepared = (res.data || []).map((coin) => {
          const raw = coin.sparkline_in_7d?.price || [];
          const slice = raw.length > 24 ? raw.slice(-24) : raw;
          const points = slice.map((p, i) => ({ time: i, price: p }));
          return {
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol,
            image: coin.image,
            current_price: coin.current_price,
            data: points,
          };
        });

        if (mounted) {
          setData(prepared);
          // build merged chartData where each time has price per symbol
          const merged = [];
          if (prepared.length > 0) {
            const length = prepared[0].data.length;
            for (let i = 0; i < length; i++) {
              const entry = { time: i };
              prepared.forEach((c) => {
                const key = c.symbol?.toUpperCase() || c.id;
                entry[key] = c.data[i]?.price;
              });
              merged.push(entry);
            }
          }
          setChartData(merged);
        }
      } catch (err) {
        console.error("MarketChart fetch error:", err);
        // Interpret common HTTP errors
        if (err.response && err.response.status === 429) {
          setError("Rate limit exceeded (429). Please wait a moment and retry.");
        } else if (err.response && err.response.status === 401) {
          setError("Unauthorized (401). The API refused the request.");
        } else {
          setError("Failed to load market data.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchMarket();
    return () => {
      mounted = false;
    };
  }, [currency]);

  if (loading) {
    return (
      <div className="mt-8 card p-4">
        <Spinner message="Loading market sparklines…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 card p-4">
        <h2 className="text-xl font-semibold mb-2">Top 10 — 24h sparklines</h2>
        <div className="text-sm text-rose-500">{error}</div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  // palette for up to 10 lines - blue-based range
  const colors = ['#93c5fd','#60a5fa','#3b82f6','#2563eb','#1d4ed8','#1e40af','#1e3a8a','#1e40af','#1d4ed8','#60a5fa'];
  const type = chartType || 'line';

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4 text-crypto-500">Top 10 — 24h sparklines</h2>
      <div style={{ height: 360 }}>
        <ResponsiveContainer width="100%" height="100%">
          {type === 'bar' ? (
            <BarChart data={data.map((c) => ({ name: c.symbol?.toUpperCase(), price: c.current_price }))}>
              <XAxis dataKey="name" stroke="#93c5fd" />
              <YAxis stroke="#93c5fd" />
              <Tooltip formatter={(value) => value?.toLocaleString()} />
              <Bar dataKey="price" fill="#3b82f6" />
            </BarChart>
          ) : (
            <LineChart data={chartData}>
              <XAxis dataKey="time" stroke="#93c5fd" />
              <YAxis stroke="#93c5fd" />
              <Tooltip formatter={(value) => value?.toLocaleString()} />
              {data.map((c, idx) => (
                <Line
                  key={c.id}
                  type="monotone"
                  dataKey={c.symbol?.toUpperCase()}
                  stroke={colors[idx % colors.length]}
                  dot={false}
                />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MarketChart;