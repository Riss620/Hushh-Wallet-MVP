import { useContext, useState } from "react";
import { AppContext } from "../App";
import { useNavigate } from "react-router-dom";

export default function Setup() {
  const { setUser } = useContext(AppContext);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const submit = () => {
    if (!name.trim()) return alert("Please enter your name");
    setUser((u) => ({ ...u, name }));
    navigate("/"); // go back to Home
  };

  return (
    <div
      className="
        min-h-screen flex items-center justify-center 
        bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500
        px-6 py-12 animate-fadeIn
      "
    >
      <div
        className="
          max-w-md w-full bg-white/20 backdrop-blur-xl 
          p-10 rounded-3xl shadow-2xl border border-white/30
          transform hover:scale-[1.02] transition-all duration-300
        "
      >
        <h1
          className="
            text-4xl font-extrabold text-center mb-6
            bg-gradient-to-r from-white to-gray-200 
            text-transparent bg-clip-text
          "
        >
          Set Up Your Wallet
        </h1>

        <p className="text-white/90 text-center mb-6 text-lg">
          Enter your name to personalize your Hushh Wallet experience.
        </p>

        {/* Input */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="
            w-full px-5 py-3 rounded-xl
            bg-white/30 text-white placeholder-white/70
            border border-white/40
            focus:outline-none focus:ring-2 focus:ring-white
            shadow-inner
          "
        />

        {/* Continue button */}
        <button
          onClick={submit}
          className="
            w-full mt-6 py-3 text-lg font-semibold 
            bg-gradient-to-r from-blue-500 to-purple-500 
            text-white rounded-xl shadow-xl
            hover:shadow-2xl hover:scale-[1.03] 
            transition-all duration-300
          "
        >
          Continue
        </button>
      </div>
    </div>
  );
}
