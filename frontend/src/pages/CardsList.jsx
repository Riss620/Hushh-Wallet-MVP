import { useContext } from "react";
import { AppContext } from "../App";
import { Link } from "react-router-dom";

export default function CardsList() {
  const { cards } = useContext(AppContext);

  return (
    <div className="px-6 py-10 min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">

      <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center">
        Your Preference Cards
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {cards.map((card) => (
          <Link
            key={card.id}
            to={`/cards/${card.id}`}
            className="
              p-6 rounded-3xl shadow-xl border
              bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500
              text-white hover:shadow-2xl hover:scale-[1.05]
              transition-all duration-300 relative overflow-hidden
            "
          >

            {/* Glow effect behind card */}
            <div className="
              absolute inset-0 opacity-30 
              bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]
            "></div>

            <div className="relative"> {/* Ensure text stays above glow */}
              <h2 className="text-2xl font-bold">{card.type}</h2>
              <p className="opacity-90 mt-2 text-sm">
                Consent Level: {card.consent}
              </p>
            </div>

          </Link>
        ))}

      </div>
    </div>
  );
}
