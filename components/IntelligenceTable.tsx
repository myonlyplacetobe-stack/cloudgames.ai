"use client";
import { useState } from "react";
import { Check, X, Gamepad, Globe, Zap, Trophy } from "lucide-react";
import clsx from "clsx";
import { providers } from "@/app/lib/providers";

export default function IntelligenceTable() {
  const [filter, setFilter] = useState("all");

  const filteredServices = providers.filter((s) => {
    if (filter === "mexico") return s.mexicoAvailable;
    return true;
  });

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-800 bg-gray-900/50">
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <h3 className="font-semibold text-lg">Service Comparison</h3>
        <div className="flex gap-2">
            <button 
                onClick={() => setFilter("all")}
                className={clsx("px-3 py-1 rounded text-sm transition-colors", filter === "all" ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700")}
            >
                All
            </button>
            <button 
                onClick={() => setFilter("mexico")}
                className={clsx("px-3 py-1 rounded text-sm transition-colors", filter === "mexico" ? "bg-green-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700")}
            >
                Mexico Available
            </button>
        </div>
      </div>
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-900 text-gray-400 uppercase text-xs">
          <tr>
            <th className="px-6 py-4 font-medium">Provider</th>
            <th className="px-6 py-4 font-medium">Price (Monthly)</th>
            <th className="px-6 py-4 font-medium">Top Specs (2026)</th>
            <th className="px-6 py-4 font-medium">Mexico Status</th>
            <th className="px-6 py-4 font-medium">Best For</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {filteredServices.map((service) => (
            <tr key={service.name} className="hover:bg-gray-800/50 transition-colors">
              <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                <Gamepad className="w-5 h-5 text-gray-500" />
                <span className="font-bold">{service.name}</span>
              </td>
              <td className="px-6 py-4 text-gray-300">{service.price}</td>
              <td className="px-6 py-4 text-gray-300">
                <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span>{service.specs}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={clsx(
                    "px-2 py-1 rounded text-xs font-medium border",
                    service.mexicoStatus === "Partnered" ? "bg-green-900/30 text-green-400 border-green-800" :
                    service.mexicoStatus === "Native Support" ? "bg-blue-900/30 text-blue-400 border-blue-800" :
                    service.mexicoStatus === "Excellent Latency" ? "bg-purple-900/30 text-purple-400 border-purple-800" :
                    "bg-orange-900/30 text-orange-400 border-orange-800"
                )}>
                    {service.mexicoStatus}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-300">
                <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-yellow-600" />
                    <span>{service.bestFor}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
