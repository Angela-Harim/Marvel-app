export default function CharacterList({ characters, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {characters.map((c) => (
        <div
          key={c.id}
          className="relative bg-blue-900/80 p-6 rounded-2xl border-2 border-red-500 shadow-[0_6px_20px_rgba(255,0,0,0.3)] hover:shadow-[0_8px_24px_rgba(255,0,0,0.5)] transform hover:-translate-y-2 transition-all duration-300 animate-fade-in"
        >
          <img
            src={c.image || `https://source.unsplash.com/300x200/?superhero,${c.name}`}
            alt={c.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-[0_2px_4px_rgba(255,0,0,0.5)]">
            {c.name}
          </h2>
          <p className="text-gray-200 mb-1">Vrai nom : {c.realName}</p>
          <p className="text-gray-200 mb-4">Univers : {c.universe}</p>
          <div className="flex gap-3">
            <button
              onClick={() => onEdit(c)}
              className="bg-white text-blue-900 px-4 py-2 rounded-lg font-semibold shadow-[0_4px_12px_rgba(255,255,255,0.3)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] transform hover:-translate-y-1 transition-all duration-300"
            >
              Modifier
            </button>
            <button
              onClick={() => onDelete(c.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold shadow-[0_4px_12px_rgba(255,0,0,0.5)] hover:shadow-[0_6px_20px_rgba(255,0,0,0.7)] transform hover:-translate-y-1 transition-all duration-300"
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}