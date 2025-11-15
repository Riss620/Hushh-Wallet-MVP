import { useContext, useEffect } from "react";
import { AppContext } from "../App";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  // Redirect to setup page if user has no name
  useEffect(() => {
    if (!user.name) {
      navigate("/setup");
    }
  }, [user.name, navigate]);

  // Prevent home render until redirect happens
  if (!user.name) return null;

  return (
    <div className="px-6 py-10 animate-fadeIn">

      {/* MAIN HEADER */}
      <div className="text-center mb-12">
        <h1
          className="
            text-5xl font-extrabold 
            bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 
            text-transparent bg-clip-text 
            drop-shadow-[0_4px_18px_rgba(0,0,0,0.25)]
          "
        >
          Welcome Back, {user.name}
        </h1>

        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Your personalized, privacy-first digital preferences wallet.  
          Secure, beautifully designed, and built just for you.
        </p>
      </div>

      {/* WALLET SUMMARY CARD */}
      <div className="
        max-w-4xl mx-auto 
        p-10 rounded-3xl shadow-2xl border 
        bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500
        text-white backdrop-blur-xl 
        transform hover:scale-[1.02] transition-all duration-300
      ">
        
        <h2 className="text-3xl font-semibold mb-6 tracking-tight">
          Wallet Overview
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* BADGE CARD */}
          <div className="
            bg-white/20 backdrop-blur-xl 
            p-6 rounded-2xl shadow-xl
          ">
            <h3 className="text-xl font-bold mb-3">Your Badge</h3>
            <p className="
              text-white text-xl font-semibold w-fit 
              px-5 py-2 rounded-lg bg-black/20 shadow-md
            ">
              {user.badge}
            </p>
          </div>

          {/* INFORMATION CARD */}
          <div className="
            bg-white/20 backdrop-blur-xl 
            p-6 rounded-2xl shadow-xl
          ">
            <h3 className="text-xl font-bold mb-3">Your Profile</h3>
            <p className="text-white/90 text-lg">
              Manage your preference cards, control consent levels,  
              and share data securely using QR-based passes.
            </p>
          </div>

        </div>

        {/* FOOTER TEXT */}
        <div className="mt-10 text-center">
          <p className="text-white/90 text-lg">
            Explore your cards to view or share your preferences.
          </p>
        </div>

      </div>
    </div>
  );
}
