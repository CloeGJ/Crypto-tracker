import { useContext } from "react";
import { CryptoContext } from "../context/CryptoContext";

function Settings() {
  const { currency, setCurrency } = useContext(CryptoContext);

  return (
<div className="min-h-screen bg-transparent text-slate-200 app-content px-4 py-6">
      <h1 className="text-2xl font-semibold mb-6 text-crypto-500">Settings</h1>
      <div className="card p-6 rounded-xl">
        <label className="text-slate-200 font-semibold mb-2 block">
          Select Currency:
        </label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="p-3 rounded-lg bg-[#031b3f] border border-blue-700/70 text-slate-100 focus:outline-none focus:ring-2 focus:ring-crypto-300"
        >
          <option value="php">₱ Peso (PHP)</option>
          <option value="usd">$ USD</option>
          <option value="gbp">£ GBP</option>
          <option value="jpy">¥ JPY</option>
          <option value="eur">€ EUR</option>
        </select>
      </div>
    </div>
  );
}

export { Settings };
export default Settings;