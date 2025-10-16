function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <div className="image-container">
        <img src={recipe.imageUrl} alt={recipe.nama} />
      </div>

      <div className="recipe-info">
        <h2>{recipe.nama}</h2>
        <p>{recipe.deskripsi}</p>

        <h3>Bahan-bahan:</h3>
        <ul>
          {recipe.bahan.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default RecipeCard
