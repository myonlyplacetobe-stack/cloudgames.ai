import type { Metadata } from "next";
import MexicoLatencyTracker from "@/components/MexicoLatencyTracker";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Cloud Gaming in Mexico - Latency & Availability Tracker",
  description: "Find the best cloud gaming services available in Mexico. Real-time latency checks and availability status for GeForce Now, Xbox Cloud, and more.",
  keywords: ["cloud gaming mexico", "geforce now mexico", "xbox cloud gaming mexico", "cloud gaming latency mexico"],
};

export default function MexicoPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Global Comparison
        </Link>
        
        <header className="mb-12">
            <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
                <span className="text-green-500">🇲🇽</span> Cloud Gaming Mexico
            </h1>
            <p className="text-xl text-gray-400">
                Live latency tracker and availability status for Mexican gamers.
            </p>
        </header>

        <MexicoLatencyTracker />

        <section className="mt-12 prose prose-invert max-w-none">
            <h2>Why Cloud Gaming in Mexico?</h2>
            <p>
                Mexico is becoming a hub for cloud gaming in Latin America. With servers from NVIDIA (via GeForce Now Alliance) 
                and Xbox Cloud Gaming establishing local presence or nearby US South regions, latency has significantly dropped.
            </p>
            <h3>Top Recommendations</h3>
            <ul>
                <li><strong>NVIDIA GeForce Now:</strong> Best for performance. Connects to US South servers with &lt;40ms latency for Northern Mexico.</li>
                <li><strong>Xbox Cloud Gaming:</strong> Included in Game Pass Ultimate. Official support in Mexico.</li>
            </ul>
        </section>
      </div>
    </div>
  );
}
