export interface Provider {
  name: string;
  price: string;
  specs: string;
  mexicoStatus: string;
  bestFor: string;
  mexicoAvailable: boolean;
}

export const providers: Provider[] = [
  {
    name: "NVIDIA GeForce NOW",
    price: "$24.99 (Ultimate)",
    specs: "RTX 5080, 4K/240fps",
    mexicoStatus: "Partnered",
    bestFor: "Highest Fidelity / Pro Gaming",
    mexicoAvailable: true,
  },
  {
    name: "Xbox Cloud Gaming",
    price: "$19.99 (Ultimate)",
    specs: "1080p/60fps (Beta 1440p)",
    mexicoStatus: "Native Support",
    bestFor: "Value / Game Pass Library",
    mexicoAvailable: true,
  },
  {
    name: "Boosteroid",
    price: "€14.99 (Ultra)",
    specs: "4K/120fps, No limits",
    mexicoStatus: "Excellent Latency",
    bestFor: "AAA Games / No Queues",
    mexicoAvailable: true,
  },
  {
    name: "PS Plus Premium",
    price: "$17.99",
    specs: "4K Streaming (PS5 titles)",
    mexicoStatus: "Limited",
    bestFor: "PlayStation Exclusives",
    mexicoAvailable: true,
  },
];
