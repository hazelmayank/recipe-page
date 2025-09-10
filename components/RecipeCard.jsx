
export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <div className="thumb-wrap">
        <img
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
        />
      </div>

      <div className="card-body">
        <h3 className="title">{recipe.name}</h3>
        <p className="meta">
          <span> {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
          <span>{recipe.servings} servings</span>
          <span>{recipe.rating}</span>
        </p>
        <p className="desc">{recipe.instructions?.[0] || "Tasty recipe"}</p>

        <div className="tag-row">
          {recipe.tags?.slice(0, 3).map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
