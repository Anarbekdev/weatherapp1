import { useState } from "react";
import { useWeatherStore } from "../store/searchStore";
export const SearchCity = () => {
    const [valueInp, setvalueInp] = useState("");
    const { setCity } = useWeatherStore()
  
    const handleSubmit = (e) => {
      e.preventDefault();
      if (valueInp.trim()) {
        setCity(valueInp); 
      }
    };
  
    return (
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={valueInp}
          onChange={(e) => setvalueInp(e.target.value)}
          placeholder="Введите город..."
        />
        <button type="submit" className="search-btn">Искать</button>
      </form>
    );
  };
