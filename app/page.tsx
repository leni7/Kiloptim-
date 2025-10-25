"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Page() {
  const [mode, setMode] = useState<"buy" | "sell">("buy");
  const [from, setFrom] = useState("CDG");
  const [to, setTo] = useState("NYC");
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [flight, setFlight] = useState("AF011");
  const [kg, setKg] = useState(3);
  const [pricePerKg, setPricePerKg] = useState(7);
  const [holdFill, setHoldFill] = useState(62);
  const [demand, setDemand] = useState(55);
  const COMMISSION_RATE = 0.12;

  const suggestedPrice = useMemo(() => {
    const pressure = (demand * 0.6 + holdFill * 0.4) / 100;
    return +(5 + (10 - 5) * pressure).toFixed(2);
  }, [demand, holdFill]);

  const total = +(kg * pricePerKg).toFixed(2);
  const commission = +(total * COMMISSION_RATE).toFixed(2);
  const sellerReceives = mode === "sell" ? +(total - commission).toFixed(2) : undefined;

  const listings = [
    { id: 1, type: "sell", user: "Camille B.", kg: 4, p: 6.5 },
    { id: 2, type: "sell", user: "Malik R.", kg: 2, p: 7.2 },
    { id: 3, type: "buy", user: "Sara L.", kg: 3, p: 7.8 },
    { id: 4, type: "sell", user: "Entreprise X", kg: 10, p: 6.8 },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="container py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">K</div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Kiloptim</h1>
              <p className="text-xs text-slate-500 -mt-1">Place de marché des kilos en soute</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#simulateur" className="hover:text-slate-900 text-slate-600">Simulateur</a>
            <a href="#marche" className="hover:text-slate-900 text-slate-600">Marché</a>
            <a href="#avantages" className="hover:text-slate-900 text-slate-600">Avantages</a>
            <a href="#impact" className="hover:text-slate-900 text-slate-600">Impact</a>
          </nav>
          <a href="#cta" className="btn btn-primary text-sm">Demander un accès</a>
        </div>
      </header>

      <section className="container py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="badge mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Prototype interactif
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Monétisez les kilos inutilisés.
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Achetez ou vendez des kilos de bagages sur un même vol, à un prix ajusté par l'offre et la demande.
            </p>
            <ul className="mt-6 text-slate-700 space-y-2 text-sm">
              <li>• Prix indicatif entre 5€ et 10€ / kg (moyenne visée ≈ 7€)</li>
              <li>• Commission compagnie aérienne sur chaque transaction</li>
              <li>• Intégration prévue dans le parcours de réservation</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#simulateur" className="btn btn-primary text-sm">Essayer le simulateur</a>
              <a href="#marche" className="btn btn-outline text-sm">Voir le marché du vol</a>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Votre vol</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500">De</label>
                <input value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"/>
              </div>
              <div>
                <label className="text-xs text-slate-500">À</label>
                <input value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"/>
              </div>
              <div>
                <label className="text-xs text-slate-500">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"/>
              </div>
              <div>
                <label className="text-xs text-slate-500">N° de vol</label>
                <input value={flight} onChange={(e) => setFlight(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"/>
              </div>
            </div>
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm flex items-center justify-between">
              <div>
                <div className="font-medium">{from} → {to} • {flight}</div>
                <div className="text-slate-500">{new Date(date).toLocaleDateString()}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">Remplissage soute</div>
                <div className="font-semibold">{holdFill}%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="simulateur" className="container py-10">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Simulateur d'échange de kilos</h3>
              <div className="flex bg-slate-100 p-1 rounded-xl text-sm">
                <button onClick={() => setMode('buy')} className={`px-3 py-1.5 rounded-lg ${mode === 'buy' ? 'bg-white shadow font-medium' : 'text-slate-600'}`}>J'achète</button>
                <button onClick={() => setMode('sell')} className={`px-3 py-1.5 rounded-lg ${mode === 'sell' ? 'bg-white shadow font-medium' : 'text-slate-600'}`}>Je vends</button>
              </div>
            </div>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-slate-500">Kilos</label>
                <input type="range" min={1} max={20} value={kg} onChange={(e) => setKg(+e.target.value)} className="w-full"/>
                <div className="mt-1 text-sm"><span className="font-semibold">{kg} kg</span></div>
              </div>
              <div>
                <label className="text-xs text-slate-500">Prix / kg (€)</label>
                <input type="range" min={5} max={10} step={0.1} value={pricePerKg} onChange={(e) => setPricePerKg(+e.target.value)} className="w-full"/>
                <div className="mt-1 text-sm">
                  <span className="font-semibold">{pricePerKg.toFixed(2)}€</span>
                  <span className="ml-2 text-xs text-slate-500">(suggestion : {suggestedPrice}€)</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="text-xs text-slate-500">Total {mode === 'buy' ? 'à payer' : \"de l'offre\"}</div>
                <div className="text-2xl font-extrabold">{total} €</div>
                <div className="text-xs text-slate-500">Commission compagnie (≈{(COMMISSION_RATE*100).toFixed(0)}%) : {commission} €</div>
                {mode === 'sell' && (
                  <div className="text-xs text-slate-500">Vous recevez : <span className="font-semibold text-slate-800">{sellerReceives} €</span></div>
                )}
              </div>
            </div>

            <button className="mt-6 w-full md:w-auto btn btn-primary">
              {mode === 'buy' ? 'Confirmer mon achat de kilos' : 'Publier mon offre de kilos'}
            </button>

            <p className="mt-3 text-xs text-slate-500">
              Démo uniquement : aucune transaction réelle n'est effectuée.
            </p>
          </div>

          <div className="card p-6">
            <h4 className="font-semibold">Conditions du vol (simulation)</h4>
            <div className="mt-4">
              <label className="text-xs text-slate-500">Remplissage de la soute (%)</label>
              <input type="range" min={0} max={100} value={holdFill} onChange={(e) => setHoldFill(+e.target.value)} className="w-full"/>
              <div className="text-sm font-medium">{holdFill}%</div>
            </div>
            <div className="mt-4">
              <label className="text-xs text-slate-500">Demande de kilos (%)</label>
              <input type="range" min={0} max={100} value={demand} onChange={(e) => setDemand(+e.target.value)} className="w-full"/>
              <div className="text-sm font-medium">{demand}%</div>
            </div>
            <div className="mt-6 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <div className="flex items-center justify-between">
                <span>Prix suggéré / kg</span>
                <span className="font-semibold">{suggestedPrice} €</span>
              </div>
              <div className="h-2 mt-3 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full" style={{ width: `${((suggestedPrice-5)/(10-5))*100}%`, background: "linear-gradient(90deg, #22c55e, #0ea5e9)"}} />
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>5€</span>
                <span>10€</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Le prix réagit à la demande et au taux de remplissage pour rester juste et prévisible.
            </div>
          </div>
        </div>
      </section>

      <section id="marche" className="container py-10">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Marché du vol {flight} – {from} → {to} ({new Date(date).toLocaleDateString()})</h3>
            <span className="text-xs px-2 py-1 rounded-full bg-slate-100">Offre dispo : {(100 - holdFill) > 0 ? `${100 - holdFill}%` : "faible"}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b">
                  <th className="py-2">Profil</th>
                  <th>Type</th>
                  <th>Kilos</th>
                  <th>Prix/kg</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {listings.map((l) => (
                  <tr key={l.id} className="border-b last:border-0">
                    <td className="py-3 font-medium">{l.user}</td>
                    <td>{l.type === "sell" ? "Vend" : "Recherche"}</td>
                    <td>{l.kg} kg</td>
                    <td>{l.p.toFixed(2)} €</td>
                    <td>
                      <button className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs hover:bg-slate-50">
                        {l.type === "sell" ? "Acheter" : "Proposer"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">Données fictives à des fins de démonstration.</p>
        </div>
      </section>

      <section id="avantages" className="container py-14">
        <h3 className="text-2xl font-bold mb-6">Pourquoi Kiloptim ?</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Benefit title="Pour les passagers" points={[
            "Éviter les frais imprévus à l'aéroport",
            "Acheter des kilos moins cher que le standard",
            "Vendre ses kilos inutilisés et amortir son billet",
          ]}/>
          <Benefit title="Pour les compagnies" points={[
            "Nouveau levier de revenus (commission)",
            "Expérience client améliorée",
            "Optimisation du remplissage soute",
          ]}/>
          <Benefit title="Impact (RSE)" points={[
            "Moins de vols cargo inutiles",
            "Répartition des charges plus efficiente",
            "Réduction des émissions de CO₂ (théorique)",
          ]}/>
        </div>
      </section>

      <section id="impact" className="container pb-14">
        <div className="bg-gradient-to-r from-emerald-50 to-sky-50 rounded-2xl border border-emerald-100 p-6">
          <h3 className="text-lg font-semibold">Estimation simple (démo)</h3>
          <p className="text-sm text-slate-600 mt-1">Basée sur des hypothèses globales : 5 à 10€ / kg, moyenne visée ≈ 7€.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <MiniStat label="Kilos échangés" value={`${kg} kg`} hint="réglable via le simulateur"/>
            <MiniStat label="Revenu brut" value={`${total} €`} hint="prix × kilos"/>
            <MiniStat label="Commission compagnie" value={`${commission} €`} hint={`${(COMMISSION_RATE*100).toFixed(0)}% de commission`}/>
          </div>
        </div>
      </section>

      <section id="cta" className="container pb-16">
        <div className="card p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Intégrer Kiloptim à une compagnie pilote</h3>
            <p className="text-sm text-slate-600">Prêt(e) à tester sur un parcours de réservation réel ? Contactez-nous pour une démo complète.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input placeholder="Votre email" className="flex-1 md:w-72 px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"/>
            <button className="btn btn-primary">Demander une démo</button>
          </div>
        </div>
      </section>

      <footer className="pb-10 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Kiloptim – Prototype de maquette (non contractuel)
      </footer>
    </div>
  );
}

function Benefit({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="card p-5">
      <h4 className="font-semibold mb-3">{title}</h4>
      <ul className="text-sm text-slate-700 space-y-2">
        {points.map((p, i) => (
          <li key={i}>• {p}</li>
        ))}
      </ul>
    </div>
  );
}

function MiniStat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl bg-white border border-slate-200 p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-xl font-bold">{value}</div>
      {hint && <div className="text-xs text-slate-400">{hint}</div>}
    </div>
  );
}
