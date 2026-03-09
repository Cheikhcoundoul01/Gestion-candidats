"use client";
import { useState } from "react";

export default function GestionCandidats() {
  const [formData, setFormData] = useState({ nom: "", prenom: "", adresse: "", age: "", niveau: "" });
  const [candidats, setCandidats] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // LE LOCAL STORAGE A ÉTÉ SUPPRIMÉ D'ICI (Plus de useEffect)

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(formData).some(val => val.trim() === "")) return alert("Tous les champs sont requis !");
    
    if (editIndex !== null) {
      const updated = [...candidats];
      updated[editIndex] = formData;
      setCandidats(updated);
      setEditIndex(null);
    } else {
      setCandidats([...candidats, formData]);
    }
    setFormData({ nom: "", prenom: "", adresse: "", age: "", niveau: "" });
  };

  const handleEdit = (index) => {
    setFormData(candidats[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (index) => {
    if(confirm("Confirmer la suppression ?")) {
      setCandidats(candidats.filter((_, i) => i !== index));
    }
  };

  const filtered = candidats.filter(c => 
    `${c.nom} ${c.prenom}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-300 p-4 md:p-12 font-sans tracking-tight">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <header className="mb-12 border-l-4 border-indigo-600 pl-6">
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic">Gestion des Candidats</h1>
        </header>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* FORMULAIRE SANS STORAGE */}
          <aside className="lg:col-span-1">
            <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-2xl sticky top-10">
              <h2 className="text-white text-xs font-black mb-6 uppercase tracking-widest flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${editIndex !== null ? 'bg-amber-500 animate-pulse' : 'bg-indigo-500'}`}></span>
                {editIndex !== null ? "Modification" : "Nouvelle Entrée"}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <input placeholder="NOM" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-slate-700 rounded-lg focus:border-indigo-500 outline-none text-white text-sm uppercase font-bold transition-all"/>
                <input placeholder="PRÉNOM" value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-slate-700 rounded-lg focus:border-indigo-500 outline-none text-white text-sm uppercase font-bold transition-all"/>
                <input placeholder="ADRESSE" value={formData.adresse} onChange={e => setFormData({...formData, adresse: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-slate-700 rounded-lg focus:border-indigo-500 outline-none text-white text-sm uppercase font-bold transition-all"/>
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="ÂGE" type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-slate-700 rounded-lg focus:border-indigo-500 outline-none text-white text-sm font-bold"/>
                  <input placeholder="NIVEAU" value={formData.niveau} onChange={e => setFormData({...formData, niveau: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-slate-700 rounded-lg focus:border-indigo-500 outline-none text-white text-sm uppercase font-bold"/>
                </div>

                <button type="submit" className={`w-full font-black py-4 rounded-lg transition-all uppercase text-[10px] tracking-widest shadow-xl mt-4 ${editIndex !== null ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'} text-white`}>
                  {editIndex !== null ? "Appliquer" : "Enregistrer"}
                </button>
                
                {editIndex !== null && (
                  <button type="button" onClick={() => {setEditIndex(null); setFormData({nom:"", prenom:"", adresse:"", age:"", niveau:""})}} className="w-full py-2 text-slate-500 text-[10px] font-bold uppercase hover:text-white transition-colors">
                    Annuler
                  </button>
                )}
              </form>
            </div>
          </aside>

          {/* LISTE AVEC ACTIONS MODIFIER/SUPPRIMER */}
          <section className="lg:col-span-3 space-y-4">
            <div className="bg-[#1e293b] p-1 rounded-xl border border-slate-700 flex items-center shadow-lg">
              <span className="px-4 text-slate-500 text-lg">🔍</span>
              <input 
                placeholder="RECHERCHER DANS LA LISTE..." 
                className="w-full p-3 bg-transparent outline-none text-white text-xs font-bold tracking-widest uppercase"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="bg-[#1e293b] rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0f172a] text-slate-500 text-[10px] uppercase font-black tracking-widest border-b border-slate-700">
                    <th className="px-6 py-5 border-r border-slate-800">Candidat</th>
                    <th className="px-6 py-5 border-r border-slate-800">Adresse</th>
                    <th className="px-6 py-5 border-r border-slate-800 text-center">Âge</th>
                    <th className="px-6 py-5 border-r border-slate-800 text-center">Niveau</th>
                    <th className="px-6 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filtered.length > 0 ? filtered.map((c, i) => (
                    <tr key={i} className="hover:bg-indigo-500/5 transition-colors group">
                      <td className="px-6 py-5 font-black text-white text-sm uppercase tracking-tight border-r border-slate-800/50">
                        {c.nom} {c.prenom}
                      </td>
                      <td className="px-6 py-5 text-slate-400 text-xs font-medium uppercase border-r border-slate-800/50">
                        {c.adresse}
                      </td>
                      <td className="px-6 py-5 font-mono text-indigo-400 font-bold text-center border-r border-slate-800/50">
                        {c.age}
                      </td>
                      <td className="px-6 py-5 text-center border-r border-slate-800/50">
                        <span className="bg-[#0f172a] border border-slate-700 px-3 py-1 rounded text-[10px] font-black text-slate-300 uppercase italic shadow-sm">
                          {c.niveau}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex justify-end gap-4">
                          <button onClick={() => handleEdit(i)} className="text-[10px] font-black uppercase text-amber-500 hover:text-white transition-all underline underline-offset-4 decoration-amber-500/20">Modifier</button>
                          <button onClick={() => handleDelete(i)} className="text-[10px] font-black uppercase text-red-500 hover:text-white transition-all underline underline-offset-4 decoration-red-500/20">Supprimer</button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="5" className="p-20 text-center">
                         <p className="text-slate-600 font-black uppercase tracking-[0.5em] text-xl opacity-20 italic">Aucune Entrée Active</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            <footer className="flex justify-between items-center bg-[#1e293b] p-4 rounded-xl border border-slate-700 text-[10px] font-black text-slate-500 uppercase tracking-widest">
        
                <p className="text-indigo-400">{filtered.length} Inscrits</p>
            </footer>
          </section>

        </div>
      </div>
    </main>
  );
}