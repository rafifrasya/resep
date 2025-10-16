import './App.css'
import RecipeCard from './components/RecipeCard'

function App() {
  const recipeData = [
    {
      id: 1,
      nama: "Matcha Latte",
      imageUrl: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/7cfb79f22186cc268533023e8dd80b76/Derivates/332ef194335299044ce59aeff0d600482d22b916.jpg",
      deskripsi: "Rasanya lembut, menyegarkan, dan bikin tenang di setiap tegukan.",
      bahan: ["Bubuk Matcha", "Susu", "Chasen", "Gelas"]
    },
    {
      id: 2,
      nama: "Nasi Goreng Spesial",
      imageUrl: "https://takestwoeggs.com/wp-content/uploads/2025/03/Overhead-plate-Nasi-Goreng-Indonesian-Fried-Rice.jpg",
      deskripsi: "Nasi goreng klasik yang kaya rasa dan cocok untuk segala suasana.",
      bahan: ["Nasi Putih", "Kecap Manis", "Telur", "Wajan"]
    },
    {
      id: 3,
      nama: "Es Teh Manis",
      imageUrl: "https://d1vbn70lmn1nqe.cloudfront.net/prod/wp-content/uploads/2021/06/15093247/Ketahui-Fakta-Es-Teh-Manis.jpg",
      deskripsi: "Minuman sederhana yang selalu jadi favorit untuk melepas dahaga.",
      bahan: ["Teh Celup", "Air Panas", "Gula", "Es Batu"]
    }
  ]

  return (
    <>
      <header className="header">
        <h1>🍴 Koleksi Resep Makanan & Minuman 🍹</h1>
        <p>Cari inspirasi masakan dan minuman favoritmu di sini!</p>
      </header>

      <main className="app-container">
        <div className="recipe-list">
          {recipeData.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>© Resep sederhana 2025</p>
      </footer>
    </>
  )
}

export default App
