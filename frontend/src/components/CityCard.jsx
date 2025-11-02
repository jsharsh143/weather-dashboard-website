// src/components/CityCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/favoritesSlice";

export default function CityCard({ data }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.cities);
  if (!data) return null;

  const cityName = data.name;
  const temp = Math.round(data.main?.temp);
  const desc = data.weather?.[0]?.description;
  const iconCode = data.weather?.[0]?.icon;
  const isFav = favorites.some((c) => c.toLowerCase() === cityName.toLowerCase());

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{cityName}</h3>
          <p className="text-sm text-slate-500">{desc}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{temp}°</p>
          <img
            alt={desc}
            src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
            className="w-14 h-14"
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <Link
          to={`/city/${encodeURIComponent(cityName)}`}
          className="text-sm text-sky-600 hover:underline"
        >
          View details
        </Link>

        <button
          onClick={() => (isFav ? dispatch(removeFavorite(cityName)) : dispatch(addFavorite(cityName)))}
          className={`px-3 py-1 rounded-md text-sm ${isFav ? "bg-slate-200" : "bg-amber-300"}`}
        >
          {isFav ? "Unfavorite" : "Favorite"}
        </button>
      </div>
    </div>
  );
}
