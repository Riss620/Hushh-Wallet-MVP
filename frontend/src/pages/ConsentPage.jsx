import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../App";

export default function ConsentPage() {
  const { id } = useParams();
  const { cards, setCards } = useContext(AppContext);

  const card = cards.find((c) => c.id === id);

  const updateConsent = (level) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, consent: level } : c
      )
    );
  };

  return (
    <div className="px-6 py-12 min-h-screen bg-gradient-to-br from-blue-50 to-pink-50">
      <div className="max-w-xl mx-auto bg-white p-10 rounded-3xl shadow-xl">
        
        <h1 className="text-3xl font-bold mb-6">{card.type}</h1>
        <p className="mb-6 text-gray-600">
          Manage consent for this preference card.
        </p>

        <div className="flex flex-col space-y-4">

          {["basic", "standard", "detailed"].map((level) => (
            <button
              key={level}
              onClick={() => updateConsent(level)}
              className={`
                py-3 rounded-xl text-lg capitalize
                transition-all duration-300 shadow-md
                ${
                  card.consent === level
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-[1.05]"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }
              `}
            >
              {level} consent
            </button>
          ))}

        </div>
      </div>
    </div>
  );
}
