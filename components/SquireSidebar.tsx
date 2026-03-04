import { Bot, MessageSquare, Sparkles } from "lucide-react";

export default function SquireSidebar() {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 sticky top-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-lg">The Squire</h3>
          <p className="text-xs text-gray-500">AI Gaming Assistant</p>
        </div>
      </div>
      
      <div className="space-y-4 mb-6">
        <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-300 mb-2">
            "Based on your location (Mexico), I recommend <strong>NVIDIA GeForce Now</strong> for the lowest latency."
          </p>
          <div className="flex items-center gap-1 text-xs text-blue-400 mt-2">
            <Sparkles className="w-3 h-3" />
            <span>AI Recommendation</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <input 
          type="text" 
          placeholder="Ask about cloud gaming..." 
          className="w-full bg-gray-950 border border-gray-800 rounded-lg py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          disabled
        />
        <button className="absolute right-3 top-3 text-gray-500 hover:text-white transition-colors" disabled>
          <MessageSquare className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-center text-gray-600 mt-4">
        Coming Soon: Personalized AI recommendations based on your steam library.
      </p>
    </div>
  );
}
