📸 Image Gallery App

A simple React-based image gallery that fetches and displays images from the Picsum Photos API
.
Users can navigate through pages of images using Next and Previous buttons, with smooth loading states and responsive card design.

🚀 Features

Fetches real-time image data from Picsum Photos API

Displays author names and clickable images (open in a new tab)

Implements pagination (Next / Prev)

Loading indicator while fetching data

Fully responsive layout using Tailwind CSS

Clean component structure (App and Card)

🧩 Folder Structure
📦 image-gallery
 ┣ 📂 src
 ┃ ┣ 📂 components
 ┃ ┃ ┗ 📜 Card.jsx
 ┃ ┣ 📜 App.jsx
 ┃ ┣ 📜 App.css
 ┃ ┗ 📜 main.jsx
 ┣ 📜 package.json
 ┗ 📜 README.md

⚙️ Installation and Setup

Clone the repository

git clone https://github.com/your-username/image-gallery.git
cd image-gallery


Install dependencies

npm install


Start the development server

npm run dev


Open your browser at
👉 http://localhost:5173

💻 Tech Stack

React.js – UI Library

Axios – For API requests

Tailwind CSS – Styling

Vite – Development and build tool

🧠 How It Works

The app uses useEffect() to fetch data whenever the page index changes.

axios retrieves 10 images per page from the Picsum API.

useState() manages:

userData → API response data

index → Current page number

A loading message appears while data is being fetched.

Pagination buttons allow users to browse through pages.