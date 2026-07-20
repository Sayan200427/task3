# ☕ Coffee Rating Application

A full-stack web application that allows users to browse different coffee varieties and vote for their favorites. The application uses **Node.js**, **Express.js**, and **SQLite** to provide persistent vote tracking with a clean and responsive user interface.

---

## 📖 Overview

The Coffee Rating Application is designed to demonstrate how to build a simple full-stack web application using Express and SQLite. Users can view a list of coffee items, cast votes, and instantly see updated vote counts. All votes are stored permanently in a SQLite database.

---

## ✨ Features

- ☕ Display a collection of coffee beverages
- 👍 Vote for your favorite coffee
- 📊 Real-time vote count updates
- 💾 Persistent vote storage using SQLite
- ⚡ RESTful API with Express.js
- 📱 Responsive user interface

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- SQLite3

---

## 📂 Project Structure

```
Coffee-Rating-App/
│
├── public/
│   ├── index.html        # Main webpage
│   ├── style.css         # Styling
│   └── script.js         # Frontend logic
│
├── server.js             # Express server
├── coffee.db             # SQLite database
├── package.json          # Project metadata
├── package-lock.json
├── .gitignore
├── .gitattributes
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/coffee-rating-app.git
cd coffee-rating-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
npm start
```

or

```bash
node server.js
```

### 4. Open the Application

Visit:

```
http://localhost:3000
```

---

## ☕ Default Coffee Menu

The application comes with three predefined coffee items:

| Coffee | Description |
|---------|-------------|
| Espresso | Bold and concentrated |
| Latte | Creamy espresso with steamed milk |
| Cold Brew | Smooth and refreshing |

---

## 📡 API Endpoints

### Get All Coffee Items

**GET**

```
/api/items
```

**Response**

```json
[
  {
    "id": 1,
    "name": "Espresso",
    "description": "Bold and concentrated.",
    "votes": 12
  }
]
```

---

### Vote for a Coffee

**POST**

```
/api/items/:id/vote
```

Example

```
POST /api/items/1/vote
```

**Success Response**

```json
{
  "id": 1,
  "name": "Espresso",
  "description": "Bold and concentrated.",
  "votes": 13
}
```

---

## 💡 How It Works

1. The application loads all coffee items from the SQLite database.
2. Users click the **Vote** button for their favorite coffee.
3. The frontend sends a **POST** request to the server.
4. Express updates the vote count in SQLite.
5. The updated coffee item is returned and displayed immediately.

---

## 📸 Screenshots

Create an **images** folder and add screenshots.

```markdown
![Home Page](images/home.png)

![Voting](images/voting.png)
```

---

## 🔮 Future Improvements

- ➕ Add new coffee items
- ✏️ Edit coffee details
- 🗑️ Delete coffee entries
- 🔍 Search and filter coffees
- 📈 Leaderboard for highest-rated coffee
- 👤 User authentication
- ❤️ Favorite coffee list
- 🌙 Dark mode support

---

## 📦 Dependencies

- Express.js
- SQLite3

Install them using:

```bash
npm install
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository

2. Create a new feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Sayan Biswas**

- GitHub: https://github.com/Sayan200427
- LinkedIn: *(Add your LinkedIn profile here)*

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub!