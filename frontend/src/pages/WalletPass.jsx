import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api/api";

export default function WalletPass() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [data, setData] = useState(null);
  const [view, setView] = useState("front");

  useEffect(() => {
    if (token) {
      API.get(`/share/present/${token}`)
        .then((res) => setData(res.data))
        .catch(() => setData({ error: "Invalid or expired token" }));
    }
  }, [token]);

  if (!data) return <p className="text-center mt-10">Loading...</p>;
  if (data.error)
    return (
      <p className="text-center mt-10 text-red-600 font-semibold">
        {data.error}
      </p>
    );

  return (
    <div className="flex justify-center px-6 py-10 animate-fadeIn">
      <div
        className="
          w-80 rounded-3xl shadow-2xl border overflow-hidden
          bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500
          text-white p-6 transform transition-all duration-500
          hover:scale-105
        "
      >
        <div className="flex justify-center space-x-3 mb-5">
          <button
            onClick={() => setView("front")}
            className={`px-4 py-2 rounded-xl ${
              view === "front" ? "bg-white/30" : "bg-white/10"
            }`}
          >
            Front
          </button>
          <button
            onClick={() => setView("back")}
            className={`px-4 py-2 rounded-xl ${
              view === "back" ? "bg-white/30" : "bg-white/10"
            }`}
          >
            Back
          </button>
        </div>

        {view === "front" && (
          <div className="space-y-4 animate-fadeIn">
            <h1 className="text-2xl font-bold tracking-tight">
              {data.type}
            </h1>
            <p className="text-white/80">Consent: {data.consent}</p>
          </div>
        )}

        {view === "back" && (
          <div className="space-y-3 animate-fadeIn">
            {Object.entries(data.data).map(([key, val]) => (
              <div
                key={key}
                className="bg-white/20 p-3 rounded-xl shadow-inner backdrop-blur-xl"
              >
                <p className="font-semibold">{key}</p>
                <p className="text-white/90 text-sm">{JSON.stringify(val)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
