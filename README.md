# Smart Grocery Shopping List (MERN)

A simple MERN stack app to manage a grocery shopping list.

**Stack:** React.js (Vite) + Tailwind CSS + Axios | Node.js + Express.js + Mongoose | MongoDB Atlas

## Features
1. Add grocery items (Name, Quantity, Price, Category)
2. Display all grocery items
3. Update and delete items
4. Calculate total shopping amount (sum of quantity x price)
5. Search grocery items by name

## Folder Structure
```
smart-grocery-list/
├── backend/
│   ├── config/db.js                  (MongoDB Atlas connection)
│   ├── controllers/groceryController.js  (CRUD + total logic)
│   ├── models/GroceryItem.js         (Mongoose schema)
│   ├── routes/groceryRoutes.js       (API routes)
│   ├── server.js                     (Express entry point)
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/groceryApi.js         (Axios calls)
    │   ├── components/               (GroceryForm, GroceryList, SearchBar, TotalCard)
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js / postcss.config.js / vite.config.js
    ├── .env.example
    └── package.json
```

## Prerequisites
- Node.js 18 or higher (check with `node -v`)
- A free MongoDB Atlas account

## Step 1: MongoDB Atlas Setup
1. Sign up / log in at https://www.mongodb.com/cloud/atlas
2. Create a **free (M0)** cluster.
3. **Database Access** -> Add New Database User -> choose a username and password (username/password authentication). Give "Read and write to any database".
4. **Network Access** -> Add IP Address -> "Allow Access From Anywhere" (`0.0.0.0/0`) is fine for a practical exam, or add your current IP.
5. **Database** -> your cluster -> **Connect** -> **Drivers** -> copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
6. Insert the database name `groceryDB` before the `?` and replace `<username>` and `<password>`:
   `mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/groceryDB?retryWrites=true&w=majority`
   If your password has special characters (@ : / ? # %), URL-encode them (for example `@` becomes `%40`), or simply use a password with only letters and numbers.

The database and collection are created automatically when you add the first item.

## Step 2: Backend Setup
```bash
cd backend
npm install
```
Create the `.env` file:
- Windows (PowerShell): `copy .env.example .env`
- Mac/Linux: `cp .env.example .env`

Open `.env` and paste your Atlas connection string in `MONGO_URI`.

Start the backend:
```bash
npm run dev
```
(`npm start` also works.) You should see:
```
Server running on http://localhost:5000
MongoDB Atlas connected
```

## Step 3: Frontend Setup
Open a **second terminal**:
```bash
cd frontend
npm install
```
Create the `.env` file:
- Windows (PowerShell): `copy .env.example .env`
- Mac/Linux: `cp .env.example .env`

Start the frontend:
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

## API Endpoints
Base URL: `http://localhost:5000/api/items`

| Method | Endpoint            | Description                          |
|--------|---------------------|--------------------------------------|
| GET    | `/api/items`        | Get all items                        |
| GET    | `/api/items?search=milk` | Search items by name (case-insensitive) |
| GET    | `/api/items/total`  | Get total shopping amount and item count |
| POST   | `/api/items`        | Add a new item                       |
| PUT    | `/api/items/:id`    | Update an item                       |
| DELETE | `/api/items/:id`    | Delete an item                       |

Sample POST / PUT body:
```json
{
  "name": "Milk",
  "quantity": 2,
  "price": 55,
  "category": "Dairy"
}
```
Valid categories: Fruits, Vegetables, Dairy, Bakery, Grains, Snacks, Beverages, Household, Other.

## Troubleshooting
| Problem | Solution |
|---------|----------|
| `MongoDB connection failed` | Check username/password in `MONGO_URI` and that Network Access allows your IP |
| `bad auth` error | Wrong database username or password (re-check, URL-encode special characters) |
| Frontend shows "Cannot load items" | Backend is not running, or `VITE_API_URL` in `frontend/.env` is wrong |
| Changed `.env` but nothing changed | Stop and restart the server (backend and frontend both read `.env` only at start) |
| Port 5000 already in use | Change `PORT` in `backend/.env` and update `VITE_API_URL` in `frontend/.env` |

## Security Note
The `.env` file holds your real database password. It is listed in `.gitignore`; never share it or upload it.
