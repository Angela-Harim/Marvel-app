import { useState, useEffect } from "react";
import CharacterForm from "./assets/components/CharacterForm";
import CharacterList from "./assets/components/CharacterList";

function App() {
  const [characters, setCharacters] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const fetchCharacters = async () => {
    try {
      const res = await fetch("http://localhost:5000/characters");
      if (!res.ok) throw new Error("Erreur lors de la récupération des personnages");
      setCharacters(await res.json());
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const addCharacter = async (char) => {
    try {
      const res = await fetch("http://localhost:5000/characters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(char),
      });
      if (!res.ok) throw new Error("Erreur lors de l'ajout du personnage");
      const newChar = await res.json();
      setCharacters([...characters, newChar]);
      setSuccess("Personnage ajouté avec succès !");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  const updateCharacter = async (char) => {
    try {
      const res = await fetch(`http://localhost:5000/characters/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(char),
      });
      if (!res.ok) throw new Error("Erreur lors de la mise à jour du personnage");
      const updatedChar = await res.json();
      setCharacters(characters.map((c) => (c.id === editing.id ? updatedChar : c)));
      setEditing(null);
      setSuccess("Personnage mis à jour avec succès !");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  const deleteCharacter = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce personnage ?")) return;
    try {
      const res = await fetch(`http://localhost:5000/characters/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Erreur lors de la suppression du personnage");
      setCharacters(characters.filter((c) => c.id !== id));
      setSuccess("Personnage supprimé avec succès !");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-red-600 to-white text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-extrabold text-center mb-10 text-red-600 drop-shadow-[0_4px_8px_rgba(255,0,0,0.5)] animate-pulse">
          MARVEL CHARACTERS
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-red-600/90 text-white rounded-lg shadow-[0_4px_12px_rgba(255,0,0,0.4)] animate-fade-in">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-blue-600/90 text-white rounded-lg shadow-[0_4px_12px_rgba(0,0,255,0.4)] animate-fade-in">
            {success}
          </div>
        )}

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-[0_6px_20px_rgba(255,0,0,0.3)] mb-8">
          <CharacterForm
            onSubmit={editing ? updateCharacter : addCharacter}
            initialData={editing}
            onCancel={() => setEditing(null)}
          />
        </div>

        <CharacterList
          characters={characters}
          onEdit={setEditing}
          onDelete={deleteCharacter}
        />
      </div>
    </div>
  );
}

export default App;