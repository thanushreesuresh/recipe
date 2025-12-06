import { useState } from "react";
import axios from "axios";

function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  const addRecipe = async () => {
    if (!name || !ingredients || !instructions) return alert("Fill all fields!");

    try {
      await axios.post("http://localhost:5000/api/recipes", {
        title: name,
        ingredients,
        instructions,
      });

      setName("");
      setIngredients("");
      setInstructions("");
      window.location.reload(); // Refresh to show new recipe
    } catch (error) {
      console.error(error);
      alert("Error adding recipe");
    }
  };

  return (
    <div>
      <h2>🍳 Add Recipe</h2>
      <input
        type="text"
        placeholder="Recipe Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Ingredients"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />

      <input
        type="text"
        placeholder="Instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
      />

      <button onClick={addRecipe}>Add</button>
    </div>
  );
}

export default AddRecipe;
