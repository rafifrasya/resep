import React from "react";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const recipeData = [
    {
      id: 1,
      nama: "Matcha Latte",
      deskripsi:"Rasanya lembut, menyegarkan, dan bikin tenang di setiap tegukan.",
      imageUrl:"https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/7cfb79f22186cc268533023e8dd80b76/Derivates/332ef194335299044ce59aeff0d600482d22b916.jpg",
      bahan: ["Bubuk Matcha", "Susu", "Chasen", "Gelas"],
    },
    {
      id: 2,
      nama: "Nasi Goreng Spesial",
      deskripsi:"Nasi goreng klasik yang kaya rasa dan cocok untuk segala suasana.",
      imageUrl:"https://asset.kompas.com/crops/VcgvggZKE2VHqIAUp1pyHFXXYCs=/202x66:1000x599/1200x800/data/photo/2023/05/07/6456a450d2edd.jpg",
      bahan: ["Nasi Putih", "Kecap Manis", "Telur", "Wajan"],
    },
    {
      id: 3,
      nama: "Es Teh Manis",
      deskripsi:"Minuman sederhana yang selalu jadi favorit untuk melepas dahaga.",
      imageUrl:"https://d1vbn70lmn1nqe.cloudfront.net/prod/wp-content/uploads/2021/06/15093247/Ketahui-Fakta-Es-Teh-Manis.jpg.webp",
      bahan: ["Teh Celup", "Air Panas", "Gula", "Es Batu"],
    },
  ];

  return (
    <>
      <header className="header">
        <h1>🍴 Koleksi Resep Makanan & Minuman 🍹</h1>
        <p>Cari inspirasi masakan dan minuman favoritmu di sini!</p>
      </header>

      <main className="recipes-container">
        {recipeData.map((item) => (
          <RecipeCard
            key={item.id}
            nama={item.nama}
            deskripsi={item.deskripsi}
            imageUrl={item.imageUrl}
            bahan={item.bahan}
          />
        ))}
      </main>

      <footer className="footer">© Resep sederhana 2025</footer>
    </>
  );
}

export default App;
