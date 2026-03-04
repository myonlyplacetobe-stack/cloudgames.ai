import Hero from "@/components/Hero";
import IntelligenceTable from "@/components/IntelligenceTable";
import SquireSidebar from "@/components/SquireSidebar";
import Link from "next/link";

function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Cloud Games Intelligence",
    "applicationCategory": "GameApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "lowPrice": "9.99",
      "highPrice": "17.99"
    },
    "description": "Compare cloud gaming services including GeForce Now, Xbox Cloud Gaming, Boosteroid, and PS Plus."
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-[family-name:var(--font-geist-sans)]">
      <JsonLd />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-12">
            <Hero />
            <section id="comparison" className="scroll-mt-16">
              <h2 className="text-3xl font-bold mb-6">Cloud Gaming Intelligence</h2>
              <IntelligenceTable />
            </section>
            <section className="mt-12 p-6 bg-green-900/20 border border-green-800 rounded-lg">
                <h3 className="text-xl font-semibold mb-2 text-green-400">Looking for Mexico Servers?</h3>
                <p className="mb-4 text-gray-300">Check our specialized latency and availability tracker for Mexico.</p>
                <Link href="/mexico" className="inline-block px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors">
                    Go to Mexico Tracker
                </Link>
            </section>
          </div>
          <aside className="lg:col-span-1">
            <SquireSidebar />
          </aside>
        </div>
      </main>
      <footer className="border-t border-gray-800 py-6 text-center text-gray-500">
        <p>© 2026 Cloud Games Intelligence. All rights reserved.</p>
      </footer>
    </div>
  );
}
