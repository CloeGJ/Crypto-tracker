import { useEffect, useContext } from "react";
import axios from "axios";
import { CryptoContext } from "../context/CryptoContext";

const useFetchCrypto = () => {
  const { setCoins, currency, setLoading } = useContext(CryptoContext);

  useEffect(() => {
    let mounted = true;

    const fetchCoins = async () => {
      setLoading?.(true);
      try {
        const { data } = await axios.get(
          `https://api.coingecko.com/api/v3/coins/markets`,
          {
            params: {
              vs_currency: currency,
              order: "market_cap_desc",
              per_page: 10,
              page: 1,
              sparkline: false,
            },
          }
        );
        if (mounted) setCoins(data);
      } catch (error) {
        console.error("Error fetching crypto data:", error);
      } finally {
        if (mounted) setLoading?.(false);
      }
    };

    fetchCoins();

    return () => {
      mounted = false;
    };
  }, [currency, setCoins, setLoading]);
};

export default useFetchCrypto;
export { useFetchCrypto };