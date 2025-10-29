# 🎬 PictureMila
**"Search Karo, Picture Mila!"** — A modern, responsive movie search web app built with HTML, CSS, and JavaScript using the OMDb API.

---

## 🌟 Features
✅ Responsive UI (desktop + mobile)  
✅ Dark theme modern look  
✅ Search any movie instantly using OMDb API  
✅ 50 default popular movies on load  
✅ Animated loader during data fetch  
✅ Clean movie cards with poster, title, year, and type  

---

## 🧠 Tech Stack
| Technology | Purpose |
|-------------|----------|
| HTML5 | Page structure |
| CSS3 | Styling and animations |
| JavaScript (ES6) | Dynamic content and API requests |
| OMDb API | Fetch movie info and posters |

---

## 📂 Project Structure
```
PictureMila/
│
├── index.html        # Main HTML page
├── style.css         # Styling + loader animation + dark theme
├── script.js         # Main JavaScript logic
├── assets/
│   └── logo.png      # White film reel logo (optional)
└── README.md         # Documentation
```

---

## 🔑 Setup Instructions

1. **Clone this repo**
   ```bash
   git clone https://github.com/syedadilshahgithub/picturemila.git
   cd picturemila
   ```

2. **Open the project**
   - Open `index.html` directly in a browser  
   - Or use **VS Code → Live Server** for auto reload

3. **Add your OMDb API key**
   In `script.js`, replace:
   ```js
   const API_KEY = "your_api_key_here";
   ```
   with your actual key (e.g. `9568ddd4`).

4. **Run the app**
   Open the page — it will show 50 default movies.  
   Use the search bar to explore more!

---

## ⚙️ API Example
```

```
- `s=` → search by movie title  
- `apikey=` → your OMDb API key  

---

## 💡 Loader Animation
Custom animation (from Uiverse.io) appears while fetching movies.

---

## 🎨 UI & Theme
- **Background:** #121212 (dark)
- **Text:** White  
- **Accent color:** #ffcc00  
- **Font:** Poppins  
- **Grid:** Responsive flex cards  

---

## 📱 Responsive Layout
| Device | Cards per row |
|---------|----------------|
| Desktop | 5 |
| Tablet  | 3 |
| Mobile  | 1–2 |

---

## 🧾 Sample Code
```js
async function searchMovies(query) {
  const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
  const data = await response.json();
  showMovies(data.Search);
}
```

---

## 💬 Tagline
> 🎥 *Search Karo, Picture Mila!*

---

## 🧑‍💻 Author
**Syed Adil Shah**  
Front-End Developer | UI Enthusiast  
📧 [syedadilshah1969@example.com]  
🌐 GitHub: [github.com/syedadilshahgithub](https://github.com/syedadilshahgithub)
