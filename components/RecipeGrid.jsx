import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }) {
  if (!recipes?.length) {
    return <p className="empty">No recipes found.</p>;
  }
  return (
    <section className="grid">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </section>
  );
}
