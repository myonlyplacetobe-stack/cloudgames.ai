"use client";
import { useState, useEffect } from "react";
import { Wifi, Signal, Globe } from "lucide-react";

const regions = [
  { name: "NVIDIA (US South)", location: "Dallas, TX", baseLatency: 35 },
  { name: "Xbox Cloud (Mexico)", location: "Querétaro", baseLatency: 15 },
  { name: "Boosteroid (US)", location: "Florida", baseLatency: 55 },
];

export default function MexicoLatencyTracker() {
  const [pings, setPings] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate pinging
    const timer = setTimeout(() => {
      const newPings: Record<string, number> = {};
      regions.forEach(r => {
        // Add some random variance to simulate real network conditions
        newPings[r.name] = r.baseLatency + Math.floor(Math.random() * 10);
      });
      setPings(newPings);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {regions.map((region) => (
            <div key={region.name} className="bg-gray-900 border border-gray-800 rounded-xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Globe className="w-24 h-24" />
                </div>
                
                <h3 className="text-lg font-bold mb-1">{region.name}</h3>
                <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
                    <Signal className="w-3 h-3" /> {region.location}
                </p>

                <div className="flex items-end gap-2">
                    {loading ? (
                        <div className="h-8 w-16 bg-gray-800 animate-pulse rounded" />
                    ) : (
                        <span className={`text-3xl font-mono font-bold ${
                            pings[region.name] < 40 ? "text-green-400" : 
                            pings[region.name] < 80 ? "text-yellow-400" : "text-red-400"
                        }`}>
                            {pings[region.name]}
                        </span>
                    )}
                    <span className="text-gray-500 mb-1">ms</span>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-800">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">Status</span>
                        <span className="flex items-center gap-1 text-green-400">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Operational
                        </span>
                    </div>
                </div>
            </div>
        ))}
    </div>
  );
}
