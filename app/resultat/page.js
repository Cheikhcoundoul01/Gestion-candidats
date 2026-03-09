"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function ListeEtudiants() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // On récupère les données passées par l'URL pour simuler une liste temporaire
  const etudiantInitial = {
    nom: searchParams.get("nom") || "",
    prenom: searchParams.get("prenom") || "",
    adresse: searchParams.get("adresse") || "",
    age: searchParams.get("age") || "",
    niveau: searchParams.get("niveau") || "",
  };

  // On initialise l'état avec l'étudiant reçu (s'il existe)
  const [candidats, setCandidats] = useState(etudiantInitial.nom ? [etudiantInitial] : []);
  const [search, setSearch] = useState("");

  const supprimer = (index) => {
    if (confirm("Supprimer définitivement cet étudiant ?")) {
      setCandidats(candidats.filter((_, i) => i !== index));
    }
  };

  const preparerModification = (c) => {
    // On renvoie les données vers le formulaire via l'URL pour les modifier
    const params = new URLSearchParams(c).toString();
    router.push(`/form?${params}`);
  };

  const filtrer = candidats.filter(c => 
    `${c.nom} ${c.prenom}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-200 p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <header className="flex justify-between items-center mb-10">
          <div className="border-l-8 border-slate-900 pl-6">
            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter italic">Gestion Étudiants</h1>
            <p className="text-slate-600 font-bold uppercase text-xs tracking-widest mt-1">Données volatiles (Session uniquement)</p>
          </div>
          <button onClick={() => router.push("/form")} className="bg-slate-900 text-white px-8 py-4 border-2 border-slate-900 font-black text-xs uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            + Nouveau
          </button>
        </header>

        <div className="bg-white border-4 border-slate-900 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          <div className="p-6 border-b-4 border-slate-900 bg-slate-50">
            <input 
              onChange={(e) => setSearch(e.target.value)}
              placeholder="RECHERCHE RAPIDE..." 
              className="w-full p-4 bg-white border-2 border-slate-900 outline-none focus:bg-yellow-50 font-black text-sm uppercase tracking-widest"
            />
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] font-black uppercase tracking-[0.2em] text-white bg-slate-900">
                <th className="px-8 py-5">Identité (Filiation)</th>
                <th className="px-8 py-5">Localisation</th>
                <th className="px-8 py-5 text-center">Âge / Niveau</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-900">
              {filtrer.length > 0 ? filtrer.map((c, i) => (
                <tr key={i} className="hover:bg-yellow-50 transition-colors">
                  <td className="px-8 py-6 font-black text-slate-900 uppercase text-sm">
                    {c.nom} <span className="text-slate-500">{c.prenom}</span>
                  </td>
                  <td className="px-8 py-6 text-slate-700 font-bold text-xs uppercase">{c.adresse}</td>
                  <td className="px-8 py-6 text-center">
                    <span className="bg-blue-600 text-white px-3 py-1 font-black text-[10px] uppercase italic">
                      {c.age} ANS • {c.niveau}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right space-x-2">
                    <button 
                      onClick={() => preparerModification(c)}
                      className="bg-orange-500 text-white border-2 border-slate-900 px-3 py-1 text-[10px] font-black uppercase hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                    >
                      Modifier
                    </button>
                    <button 
                      onClick={() => supprimer(i)} 
                      className="bg-red-600 text-white border-2 border-slate-900 px-3 py-1 text-[10px] font-black uppercase hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="p-20 text-center text-slate-400 font-black uppercase tracking-widest opacity-30 text-2xl">
                    Aucune donnée
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}