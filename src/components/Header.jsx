// import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites);
  return (
    <header className="flex items-center justify-between px-6 py-3 shadow-2xs rounded-2xl bg-white sticky top-0 z-50">
      {/* Logo / Title */}
      <h1
        className="text-lg font-semibold cursor-pointer"
        onClick={() => navigate("/")}
      >
        MyStore
      </h1>

      {/* Favorite Icon */}
      <button
        onClick={() => navigate("/favorites")}
        aria-label="View favorite products"
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
      >
        <i style={{ color: "red", fontSize: "20px" }} class="fa-solid fa-heart"></i>

        {/* Badge (optional) */}
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
          {favorites.length}
        </span>
      </button>
    </header>
  );
};

export default Header;
