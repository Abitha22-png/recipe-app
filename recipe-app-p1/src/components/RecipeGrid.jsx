function RecipeGrid({ recipes = [] }) {

  console.log("Grid Data:", recipes);

  return (
    <div>
      {recipes.map((recipe) => (
        <h1 key={recipe.idMeal}>
          {recipe.strMeal}
        </h1>
      ))}
    </div>
  );
}

export default RecipeGrid;