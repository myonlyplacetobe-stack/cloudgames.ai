import Link from "next/link";
import { Gamepad2, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="relative z-10 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-800 text-blue-300 text-sm mb-6">
          <Gamepad2 className="w-4 h-4" />
          <span>The Future of Gaming is Here</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
          Hardware-Agnostic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Gaming</span>
        </h1>
        <p className="text-xl text-gray-400 mb-8 leading-relaxed">
          Play the latest AAA titles on any device. No expensive hardware required. 
          Compare the best cloud gaming services instantly.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="#comparison" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center gap-2">
            Start Comparison <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/mexico" className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 rounded-lg font-medium transition-all">
            Check Mexico Servers
          </Link>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 opacity-20 transform translate-x-1/4 -translate-y-1/4">
        <div className="w-[500px] h-[500px] bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-[100px]" />
      </div>
    </section>
  );
}
