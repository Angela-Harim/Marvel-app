import { useState, useEffect } from "react";

export default function CharacterForm({ onSubmit, initialData, onCancel }) {
  const [name, setName] = useState("");
  const [realName, setRealName] = useState("");
  const [universe, setUniverse] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setRealName(initialData.realName || "");
      setUniverse(initialData.universe || "");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, realName, universe });
    setName("");
    setRealName("");
    setUniverse("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-blue-900/80 p-6 rounded-2xl shadow-[0_6px_20px_rgba(255,0,0,0.3)] backdrop-blur-md animate-fade-in"
    >
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          className="w-full md:flex-1 p-3 rounded-lg border-2 border-red-500 bg-blue-950/50 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
          placeholder="Nom du personnage"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full md:flex-1 p-3 rounded-lg border-2 border-red-500 bg-blue-950/50 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
          placeholder="Vrai nom"
          value={realName}
          onChange={(e) => setRealName(e.target.value)}
        />
        <input
          className="w-full md:flex-1 p-3 rounded-lg border-2 border-red-500 bg-blue-950/50 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
          placeholder="Univers"
          value={universe}
          onChange={(e) => setUniverse(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-bold shadow-[0_4px_12px_rgba(255,0,0,0.5)] hover:shadow-[0_6px_20px_rgba(255,0,0,0.7)] transform hover:-translate-y-1 transition-all duration-300"
        >
          {initialData ? "Mettre à jour" : "Ajouter"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-bold shadow-[0_4px_12px_rgba(0,0,255,0.5)] hover:shadow-[0_6px_20px_rgba(0,0,255,0.7)] transform hover:-translate-y-1 transition-all duration-300"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}