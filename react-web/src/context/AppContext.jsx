import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as api from "../services/api";
const Context = createContext(null);
export function AppProvider({ children }) {
  const [products, setProducts] = useState([]), [categories, setCategories] = useState([]), [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true), [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [p,c,i] = await Promise.all([api.getProducts(), api.getCategories(), api.getInventory()]);
      setProducts(p); setCategories(c); setInventory(i);
    } catch (e) { setError(e.response?.data?.message || "Unable to load data. Check that the API is running."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return <Context.Provider value={{products,categories,inventory,loading,error,refresh,setError}}>{children}</Context.Provider>;
}
export const useApp = () => useContext(Context);
