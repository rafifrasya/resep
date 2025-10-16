const RecipeCard = ({ nama, deskripsi, imageUrl, bahan }) => {
  return (
    <div className="card">
      <img src={imageUrl} alt={nama} />
      <div className="card-content">
        <h2>{nama}</h2>
        <p>{deskripsi}</p>
        <div className="bahan-container">
          {bahan.map((item, index) => (
            <span className="bahan" key={index}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
