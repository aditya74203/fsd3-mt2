# Campus Lost and Found Portal (`fsd3-mt2`)

A full-stack web application built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** for reporting, browsing, and managing lost and found items on campus.

## Project Structure

```
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── BrowseItems.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   └── ReportItem.jsx
│   │   ├── services/
│   │   │   ├── dashboard.service.js
│   │   │   └── item.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── dashboard.controller.js
│   │   └── item.controller.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   ├── dashboard.routes.js
│   │   └── item.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## Features

- **Dashboard**: Real-time summary of total reports, lost items, found items, open reports, and returned items.
- **Report Item**: Submit lost or found item reports with validation; every new report starts with status `Open`.
- **Browse & Manage Items**: Search by item name, filter by report type (`Lost` / `Found`) and category (`Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`), update status (`Claimed` / `Returned`), or delete reports.
- **Item Details**: View complete item details and update report status.

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category`, `status`) |
| `GET` | `/api/items/:id` | Get item report details |
| `PUT` | `/api/items/:id` | Update item details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics |

## Local Setup & Execution

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MongoDB connection string (local MongoDB or MongoDB Atlas):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env` if needed (optional in local dev since Vite proxies `/api` to `http://localhost:5000`):

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Deployment on Render

1. **Backend (Web Service)**:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `MONGO_URI` (MongoDB Atlas URI), `CLIENT_URL` https://fsd3-mt2-zglv.onrender.com
2. **Frontend (Static Site)**:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variables: `VITE_API_URL` https://fsd3-mt2-1-e0el.onrender.com
b