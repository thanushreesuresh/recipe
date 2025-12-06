import { useEffect, useState } from "react";
import axios from "axios";

function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/recipes");
      setRecipes(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <div>
      <h2>🍲 Recipe List</h2>
      {recipes.map((recipe, index) => (
        <div key={index}>
          <h3>{recipe.name}</h3>
          <p><b>Ingredients:</b> {recipe.ingredients}</p>
          <p><b>Instructions:</b> {recipe.instructions}</p>
        </div>
      ))}
    </div>
  );
}

export default RecipeList;
