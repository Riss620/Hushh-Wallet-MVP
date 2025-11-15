import { useState } from "react";
import API from "../api/api";

export default function PresentCard() {
  const [tokenId, setTokenId] = useState("");
  const [result, setResult] = useState(null);

  const present = async () => {
    try {
      const res = await API.get(`/share/present/${tokenId}`);
      setResult(res.data);
    } catch (err) {
      setResult({
        error: err.response?.data?.error || "Invalid or expired token",
      });
    }
  };

  return (
    <div className="px-6 py-8">
      <h1 className="text-3xl font-bold text-hushh-dark mb-6">
        Present Card
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <label className="block text-gray-700 font-medium mb-2">
          Enter Token
        </label>

        <input
          className="border p-3 rounded-lg w-full mb-4"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value)}
          placeholder="Enter token ID..."
        />

        <button
          onClick={present}
          className="bg-hushh-primary text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Fetch Card
        </button>
      </div>

      {result && (
        <div className="bg-white p-6 mt-6 rounded-xl shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold mb-3">Result</h2>
          <pre className="text-sm bg-gray-50 p-4 rounded-lg overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
