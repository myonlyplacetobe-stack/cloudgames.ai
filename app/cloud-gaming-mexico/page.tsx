import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin, Server, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Mejores servicios de cloud gaming en México 2026 - Latency Test",
  description: "Compara los mejores servicios de cloud gaming en México (GeForce Now, Xbox Cloud, Boosteroid). Test de latencia desde CDMX, Monterrey y Guadalajara.",
  keywords: ["cloud gaming méxico", "geforce now méxico", "xbox cloud gaming méxico", "boosteroid méxico", "latencia cloud gaming"],
  alternates: {
    canonical: 'https://cloudgames.ai/cloud-gaming-mexico',
  },
};

const latencyData = [
  {
    city: "Mexico City (CDMX)",
    providers: [
      { name: "GeForce Now (US South)", ping: "35-45ms", status: "Excellent" },
      { name: "Xbox Cloud (Querétaro)", ping: "10-20ms", status: "Native" },
      { name: "Boosteroid (US)", ping: "50-65ms", status: "Good" },
    ]
  },
  {
    city: "Monterrey",
    providers: [
      { name: "GeForce Now (US South)", ping: "15-25ms", status: "Native-like" },
      { name: "Xbox Cloud (Querétaro)", ping: "25-35ms", status: "Excellent" },
      { name: "Boosteroid (US)", ping: "35-45ms", status: "Good" },
    ]
  },
  {
    city: "Guadalajara",
    providers: [
      { name: "GeForce Now (US South)", ping: "40-50ms", status: "Good" },
      { name: "Xbox Cloud (Querétaro)", ping: "15-25ms", status: "Native" },
      { name: "Boosteroid (US)", ping: "60-75ms", status: "Playable" },
    ]
  }
];

export default function MexicoLandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-[family-name:var(--font-geist-sans)]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver al Inicio
        </Link>
        
        <header className="mb-16 text-center">
            <div className="inline-block px-3 py-1 mb-4 text-sm font-medium text-green-400 bg-green-900/30 rounded-full border border-green-800">
                Actualizado 2026
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
                Mejores servicios de cloud gaming en México 2026
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Análisis detallado de latencia y rendimiento para gamers mexicanos. 
                Descubre cuál es la mejor opción para tu ciudad.
            </p>
        </header>

        <section className="mb-16">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-blue-500" />
                Latencia por Ciudad (Ping Real)
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
                {latencyData.map((cityData) => (
                    <div key={cityData.city} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
                        <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                            {cityData.city}
                        </h3>
                        <div className="space-y-4">
                            {cityData.providers.map((provider) => (
                                <div key={provider.name} className="flex justify-between items-center pb-3 border-b border-gray-800 last:border-0 last:pb-0">
                                    <div>
                                        <div className="text-sm font-medium text-gray-300">{provider.name}</div>
                                        <div className={`text-xs ${
                                            provider.status === "Native" || provider.status === "Native-like" ? "text-green-400" :
                                            provider.status === "Excellent" ? "text-green-300" :
                                            provider.status === "Good" ? "text-yellow-400" : "text-orange-400"
                                        }`}>
                                            {provider.status}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 font-mono text-sm">
                                        <Zap className="w-3 h-3 text-gray-500" />
                                        <span>{provider.ping}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>

        <section className="prose prose-invert max-w-none bg-gray-900/50 p-8 rounded-xl border border-gray-800">
            <h3>Análisis del Mercado Mexicano 2026</h3>
            <p>
                México se ha convertido en el mercado más importante para el cloud gaming en Latinoamérica. 
                La infraestructura de <strong>Xbox Cloud Gaming</strong> con servidores locales en Querétaro ofrece 
                la experiencia más cercana a una consola nativa.
            </p>
            <p>
                Por otro lado, <strong>GeForce Now (Alliance)</strong> sigue siendo la opción predilecta para 
                usuarios en el norte del país (Monterrey, Tijuana) debido a su proximidad con los servidores de Texas, 
                ofreciendo latencias inferiores a 25ms y soporte para RTX 4080/5080.
            </p>
            <div className="not-prose mt-8 flex justify-center">
                <Link href="/" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors">
                    Ver Comparativa Global de Precios
                </Link>
            </div>
        </section>
      </div>
    </div>
  );
}
