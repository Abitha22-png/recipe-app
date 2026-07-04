import { useState, useEffect } from "react";
import api from "../services/api";
import CategoryFilter from "../components/CategoryFilter";
import IngredientFilter from "../components/IngredientFilter";
import Navbar from "../components/Navbar";
import RecipeCard from "../components/RecipeCard";
import RecipeGrid from "../components/RecipeGrid";
import SearchBar from "../components/SearchBar";
import Favorites from "./Favorites";



function Home() {
      // 1. State
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



    // 2. Function
    const fetchRecipes = async () => {
    try {
      setLoading(true);

      const response = await api.get("search.php?s=");

      setRecipes(response.data.meals || []);

      setLoading(false);
    } catch (error) {
      setError("Failed to fetch recipes");
      setLoading(false);
    }
  };




    // 3. useEffect
   useEffect(() => {
    fetchRecipes();
  }, []);





    // 4. JSX
  return (
    <div>
      <Navbar />
      <SearchBar/>
      <Favorites/>
       {/*<CategoryFilter/>
      <IngredientFilter/>
      <RecipeGrid recipes={recipes} /> */}
    </div>
  );
}

export default Home;