# 🏠 StayMate

**Find your next PG, hostel or room, anywhere in India.**

StayMate is a full-stack web app for browsing and listing PGs, hostels and rooms across Indian cities. It has a clean, light user interface , built with Node.js, Express and EJS.

---

## ✨ Features

- Browse PG, hostel and room listings from cities across India
- Each listing shows an image, title, description, price, location and state
- Filter listings by category
- Add, edit and delete listings
- Responsive layout that works on mobile, tablet and desktop
- Shared navbar and footer through EJS layouts

---

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Node.js, Express.js |
| Templating | EJS, ejs-mate |
| Database | MongoDB, Mongoose |
| Styling | Plain CSS, Bootstarp CSS |

---

## 📁 Project Structure

```
StayMate/
├── models/
├── routes/
├── views/
│   ├── includes/
│   │   └── navbar.ejs
│   ├── layouts/
│   │   └── boilerplate.ejs
│   └── listings/
├── public/
│   └── css/
│       └── style.css
├── app.js
├── package.json
└── README.md
```

---

## 🗂️ Listing Schema

| Field | Description |
| --- | --- |
| `title` | Name of the PG / hostel / room |
| `description` | Short details about the place |
| `image` | Image Photo |
| `price` | Price per month |
| `location` | City or area |
| `State` | State |
| `category` | PG, Hostel or Room |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or above)
- MongoDB (local or Atlas)

### Installation

```bash
git clone https://github.com/your-username/StayMate.git
cd StayMate
npm install
```

### Run the app

```bash
node app.js
```

Then open `http://localhost:8080` in your browser.

### Seed sample data (optional)

```bash
node init/index.js
```

---

## 🎨 Design

- Light theme only
- Indigo `#4f46e5` as the accent color
- Simple layout with a clean navbar and footer

---


## 🤝 Contributing

Contributions are welcome.

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 👤 Author

**Hemanth L**
Third-year CSE (Data Science) student

---

## 📄 License

This project is licensed under the MIT License.
