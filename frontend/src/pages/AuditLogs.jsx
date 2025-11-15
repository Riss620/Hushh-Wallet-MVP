// frontend/src/pages/AuditLogs.jsx
import { useEffect, useState } from "react";
import API from "../api/api";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    API.get("/audit")
      .then((res) => {
        if (mounted) setLogs(res.data.reverse()); // newest first
      })
      .catch((err) => console.error(err))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  return (
    <div className="px-6 py-10 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Audit Logs</h1>

      {loading && <p className="text-gray-600">Loading...</p>}

      {!loading && logs.length === 0 && <p className="text-gray-600">No audit events yet.</p>}

      <div className="space-y-4">
        {logs.map((log) => (
          <div key={log.id} className="bg-white p-4 rounded-lg border shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold">{log.action}</div>
                <div className="text-xs text-gray-500 mt-1">{new Date(log.timestamp).toLocaleString()}</div>
              </div>
              <div className="text-sm text-gray-600 ml-4">
                <pre className="whitespace-pre-wrap bg-gray-50 p-2 rounded text-xs">{JSON.stringify(log.details, null, 2)}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
