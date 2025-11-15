import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { AppContext } from "../App";
import { QRCodeCanvas } from "qrcode.react";


export default function CardDetails() {
  const { id } = useParams();
  const { cards } = useContext(AppContext);

  const card = cards.find((c) => c.id === id);

  const [token, setToken] = useState(null);
  const [expires, setExpires] = useState(null);

  if (!card) return <p className="text-red-500">Card not found!</p>;

  // Local UUID generator (pure frontend)
  function generateLocalToken() {
    return "xxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0;
      const v = c === "x" ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  const generate = () => {
    const newToken = generateLocalToken();
    console.log("Generated Local Token:", newToken);

    setToken(newToken);
    setExpires(Date.now() + 3 * 60 * 1000); // 3 minutes
  };

  return (
    <div className="px-6 py-8">
      <h1 className="text-2xl font-bold mb-4">{card.type}</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <pre className="text-sm">{JSON.stringify(card.data, null, 2)}</pre>
      </div>

      <button
        onClick={generate}
        className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
      >
        Share Card (Generate Token)
      </button>

      {/* QR Section */}
  {token && (
  <div className="">
    <h3 className="text-lg font-semibold mb-3">Scan this QR</h3>

    <QRCodeCanvas
      value={`http://localhost:5173/wallet?token=${token}`}
      size={180}
    />

    <p className="mt-3 text-sm text-gray-600">Token: {token}</p>
    <p className="text-sm text-red-500">Expires in 3 minutes</p>
  



          <button
            onClick={() => {
              setToken(null);
              alert("Token revoked!");
            }}
            className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Revoke Access
          </button>
        </div>
      )}
    </div>
  );
}
