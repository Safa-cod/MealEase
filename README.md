# MealEase
<div align="center">

<img src="docs/banner.svg" alt="MealEase" width="100%"/>

![React](https://img.shields.io/badge/React-3A7D44?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-F4A261?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-3A7D44?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-E76F51?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-F4A261?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

---

## 📖 Table of contents
[About](#-about) · [Screenshots](#-screenshots) · [Features](#-features) · [Roles](#-roles-and-permissions) · [Calculations](#-how-the-money-is-calculated) · [Tech stack](#-tech-stack) · [Structure](#-project-structure) · [Run it](#-run-the-frontend) · [Database](#-database) · [Backend](#-backend) · [API](#-api) · [Status](#-current-status) · [Troubleshooting](#-troubleshooting)

## 🍽️ About

MealEase is for bachelor homes, messes and shared apartments where members eat together and share costs. The admin records daily meals, bazar (grocery) expenses, utility bills and member deposits. MealEase then works out the **meal rate** and every member's **balance** automatically, so nobody does the math by hand. Each member can log in and see only their own meals, deposits and balance.

## 🖼️ Screenshots

| Login | Dashboard |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Daily meals | Balances |
|---|---|
| ![Meals](docs/screenshots/meals.png) | ![Balances](docs/screenshots/balances.png) |

| Dark mode | Mobile |
|---|---|
| ![Dark mode](docs/screenshots/dark-mode.png) | ![Mobile](docs/screenshots/mobile.png) |

## ✨ Features

### 🔐 Login
- Admin and every member log in with their **own email and password**
- Wrong details show a clear error message
- Members only see their own data

### 📊 Dashboard
- 9 summary cards: total members, today's meals, month meals, meal rate, food cost, utility cost, combined cost, total deposits and outstanding dues
- Bar chart comparing food and utility cost for the month
- Latest bazar entries of the month

### 👥 Members
- Add, edit and remove members with name, phone, **login email**, **password** and joining date
- The same email cannot be used twice
- Passwords are hidden as dots in the list

### 🍳 Daily meals
- One table for all members: breakfast, lunch and dinner
- Admin changes meals with **−** and **+** buttons (0.5 at a time) or types any number such as 2 or 1.5
- Saves when you press Enter or click away
- **Day total** for each member, **month total** for each member, and a total for all members that day
- **Mark all 1-1-1** button to fill a normal day quickly
- Date picker to view or fix any past day
- Only one record per member per date

### 🛒 Bazar and food expenses
- Date, item, category, amount and who bought it
- Categories: Rice, Vegetables, Fish, Meat, Oil and spices, Other groceries
- Add, edit and delete, filtered by the selected month

### 💡 Utility bills
- Date, bill name and amount (electricity, gas, water, internet and others)
- Kept separate from food cost
- Split equally among members who had joined by that month

### 💰 Deposits
- Member, date, amount and method: Cash, bKash, Nagad, Rocket or Bank
- Add, edit and delete, with each member's total on the balances page

### ⚖️ Balances
- Per member: meals, meal cost, utility share, total payable, deposit and balance
- 🟢 **Extra** (money left), 🔴 **Due** (needs to pay) or **Settled**

### 🎨 Look and feel
- Fresh green, orange and tomato red on warm cream
- Light and dark mode, and a layout that works on phones
- Month picker in the header to view any month

## 👑 Roles and permissions

| Action | Admin | Member |
|---|:---:|:---:|
| See dashboard and totals | ✅ | ✅ |
| See all members | ✅ | Own only |
| Add, edit, remove members | ✅ | ❌ |
| Enter and edit meals | ✅ | ❌ |
| See meals | All | Own only |
| Add, edit, delete bazar and utility bills | ✅ | ❌ |
| See bazar and utility bills | ✅ | ✅ |
| Add, edit, delete deposits | ✅ | ❌ |
| See deposits and balance | All | Own only |

## 🧮 How the money is calculated

```
Meal Rate      = Total Food Expenses ÷ Total Meals
Meal Cost      = Member's Meals × Meal Rate
Utility Share  = Total Utility Bills ÷ Members who joined by that month
Total Payable  = Meal Cost + Utility Share
Balance        = Deposits − Total Payable
```

Everything is calculated per month, using the month selected in the header. Decimals are supported, so 0.5 meals work correctly.

## 🧰 Tech stack

| Part | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS 4, Recharts, Lucide icons |
| Backend | Node.js, Express 5, JWT login, bcrypt password hashing |
| Database | PostgreSQL with foreign keys and checks |
| Safety | Rate-limited login, parameterized SQL queries, role checks on every route |

## 📁 Project structure

```
MealEase/
├── 🎨 frontend/
│   ├── src/App.jsx      pages, login and layout
│   ├── src/Meals.jsx    daily meal sheet
│   ├── src/Crud.jsx     reusable add, edit, delete table
│   ├── src/store.js     data, demo data and money calculations
│   └── src/index.css    colors and styles
├── ⚙️ backend/
│   ├── src/server.js    routes and monthly summary
│   ├── src/auth.js      login check and admin-only guard
│   ├── src/crud.js      reusable table routes
│   ├── src/setup.js     creates tables and the admin account
│   └── src/db.js        database connection
└── 🗄️ database/
    ├── schema.sql       tables
    └── seed.sql         demo data
```

## 🚀 Run the frontend

Needs [Node.js](https://nodejs.org) 18 or newer.

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**.

### 🔑 Demo logins

| Role | Email | Password |
|---|---|---|
| 👑 Admin | `admin@mealease.local` | `admin123` |
| 🙋 Member | `rahim@mealease.local` | `rahim123` |
| 🙋 Member | `karim@mealease.local` | `karim123` |
| 🙋 Member | `hasan@mealease.local` | `hasan123` |

To add a member: log in as admin → **Members** → fill in the form → **Add**, then give them the email and password.

## 🗄️ Database

Needs [PostgreSQL](https://www.postgresql.org/download/).

```bash
createdb -U postgres mealease
psql -U postgres -d mealease -f database/schema.sql
psql -U postgres -d mealease -f database/seed.sql   # optional demo data
```

| Table | Holds |
|---|---|
| `members` | name, phone, joining date, active flag |
| `users` | login email, password hash, role (admin or member), linked member |
| `meal_records` | breakfast, lunch, dinner per member per date (one row per member per date) |
| `food_expenses` | date, item, category, amount, buyer |
| `utility_expenses` | date, bill name, amount |
| `deposits` | member, date, amount, method |

## ⚙️ Backend

```bash
cd backend
cp .env.example .env     # fill in database password, JWT secret and admin login
npm install
npm run setup            # creates tables and the admin account
npm run dev              # API on http://localhost:4000
```

| `.env` setting | Meaning |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | long random text used to sign logins |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | the first admin account |
| `CLIENT_URL` | frontend address allowed to call the API |
| `PORT` | API port, default 4000 |

## 🔌 API

Send `Authorization: Bearer <token>` on every route except login.

| Method | Route | Who | Does |
|---|---|---|---|
| POST | `/api/login` | Everyone | Returns a token, role and member id |
| POST | `/api/users` | Admin | Creates a member login |
| GET | `/api/members`, `/food`, `/utility`, `/deposits` | Logged in | List (members see only their own) |
| POST | same routes | Admin | Add a record |
| PUT, DELETE | same routes + `/:id` | Admin | Edit or delete (members are deactivated, not erased) |
| GET | `/api/meals/:date` | Logged in | Meals for a date |
| PUT | `/api/meals/:date/:memberId` | Admin | Save a member's meals for that date |
| GET | `/api/summary/:month` | Logged in | Totals, meal rate and balances for `YYYY-MM` |

## 🚧 Current status

- ✅ Frontend works on its own and saves demo data in the browser
- ✅ Backend and database are ready
- 🔜 Connecting the frontend to the backend, so data is shared across devices and logins are secure

> ⚠️ The frontend login is for demo only, because passwords are stored in the browser. Real security comes once the frontend uses the backend login.

**Not built yet:** month closing and carry-forward, PDF and Excel reports, notifications, receipt images, custom utility sharing.

## 🛠️ Troubleshooting

| Problem | Fix |
|---|---|
| `npm is not recognized` | Install Node.js from nodejs.org, then restart VS Code |
| PowerShell blocks scripts | Use `npm.cmd` instead of `npm` |
| `localhost refused to connect` | Keep the terminal running `npm run dev` and open the link it shows |
| `password authentication failed` | Check the password in `backend/.env` |

---

<div align="center">

Made with 🥬 🍅 🍊 for shared kitchens

</div>
