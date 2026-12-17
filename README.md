# MealEase
# 🍛 MealEase

**Meals, bazar and balances for your mess, on your phone.**

---

## 📚 Contents

Features · Roles · Admin guide · Member guide · Money rules · Setup · Sharing · Hosting · Database · API · FAQ · Problems · Safety

---

## ✨ Features

### 🔐 Login
- Email and password login, valid for 7 days
- Passwords stored as secure hashes
- Separate admin and member access

### 🏠 Home
- Month selector
- Meal rate, month meals and today’s meals
- Food, utility and combined cost
- Deposits and dues
- Total members (admin)
- Food vs utility chart

### 👥 Members
- Add, edit and remove members (admin)
- Name, phone and joining date
- 🔑 Create or reset a member’s login

### 🍽️ Meals
- Pick any date
- Breakfast, lunch and dinner for each member
- + and − in half-meal steps, saved automatically
- Daily total
- Members see their day-by-day history

### 🛒 Bazar
- Item, date, category, amount and buyer
- Rice, Vegetables, Fish, Meat, Oil and spices, Other groceries

### 💡 Bills
- Bill name, date and amount

### 💰 Deposits
- Member, date, amount and method
- Cash, bKash, Nagad, Rocket, Bank

### ⚖️ Balances
- Meals, meal cost, utility share, payable and deposit
- Shows Extra, Due or Settled

### 📱 Mobile
- Bottom menu and large buttons
- 🌙 Dark mode
- Add to Home screen

---

## 👤 Roles

- 🔑 **Admin:** adds, edits and deletes everything
- 🙋 **Member:** sees own meals, deposits and balance, plus mess costs

## 📖 Admin guide

### 🟢 First-time setup
1. Log in with your admin email and password
2. Open **Members** and add every person
3. Tap 🔑 on each member and set an email and password (8+ characters)
4. Send each member the link and their own login

### ☀️ Every day
1. Open **Meals** and check the date
2. Tap **+** or **−** for breakfast, lunch and dinner
3. Wait for **Saved** to appear
4. Add any market purchase in **Bazar**

### 💵 When someone pays
1. Open **Deposits** > **Add deposit**
2. Choose the member, date, amount and method
3. Tap **Save deposit**

### 📆 End of the month
1. Check that all meals, bazar, bills and deposits are entered
2. Select the month
3. Open **Balances**
4. 🟢 **Extra:** the mess owes the member
5. 🔴 **Due:** the member must pay
6. ✅ **Settled:** nothing is left

## 🙋 Member guide

1. Open the link from your admin
2. Log in with your email and password
3. Add the app to your home screen
4. 🏠 **Home** shows the meal rate and your due
5. 🍽️ **Meals** shows your meals day by day
6. 💰 **Deposits** shows what you paid
7. ⚖️ **Balances** shows your final amount

Members can view records but cannot change them.

---

## 🧮 Money rules

- 🍚 **Meal rate** = food cost ÷ total meals
- 💡 **Utility share** = utility cost ÷ members
- 🧾 **Payable** = meals × meal rate + utility share
- ⚖️ **Balance** = deposit − payable

### Example

Food ৳3,000, utility ৳900, 100 meals, 3 members.
Meal rate is ৳30 and utility share is ৳300.

| Member | Meals | Payable | Deposit | Result |
|---|---|---|---|---|
| Rahim | 40 | ৳1,500 | ৳2,000 | 🟢 Extra ৳500 |
| Karim | 35 | ৳1,350 | ৳1,000 | 🔴 Due ৳350 |
| Hasan | 25 | ৳1,050 | ৳1,050 | ✅ Settled |

---

## 🧰 Built with

🟦 React · 🟩 Node.js + Express · 🐘 PostgreSQL

## 📁 Folders

```
MealEase
 ├─ 🎨 frontend
 ├─ ⚙️ backend
 ├─ 🗄️ sql
 └─ ▶️ START.bat
```

## 🚀 Run on Windows

1. 🟢 Install **Node.js LTS** from nodejs.org
2. 🐘 Install **PostgreSQL** and remember the password
3. 📦 Right-click the zip > **Extract All**
4. ▶️ Double-click **`START.bat`** (keep internet on)
5. 📝 First time: enter the database password, admin email and new admin password
6. 🌐 Open `http://localhost:4000`

⚠️ Keep the black window open while using the app.

## 🔗 Temporary share link

Install once:

```
winget install Cloudflare.cloudflared
```

Start the app, then run in a new terminal:

```
cloudflared tunnel --url http://localhost:4000
```

The link works only while your PC is on. It changes after a restart.

## ☁️ Online hosting (PC not needed)

1. 🗄️ Create a project on **neon.com** and copy the connection string
2. 📤 Upload the project to a **private** GitHub repository
3. 🌍 On **render.com**: New > Web Service > choose the repository > Free

**Build command**

```
npm --prefix frontend install --include=dev && npm --prefix frontend run build && npm --prefix backend install && npm --prefix backend run setup
```

**Start command**

```
npm --prefix backend start
```

| Variable | Value |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `JWT_SECRET` | 40+ random characters |
| `ADMIN_EMAIL` | Your email |
| `ADMIN_PASSWORD` | A strong password |

## 📲 Add to phone

- 🤖 **Android:** Chrome ⋮ > **Add to Home screen**
- 🍎 **iPhone:** Safari Share > **Add to Home Screen**

---

## 🗄️ Database tables

| Table | Stores |
|---|---|
| `members` | Name, phone, joining date |
| `users` | Email, password hash, role |
| `meal_records` | Meals per member per day |
| `food_expenses` | Market purchases |
| `utility_expenses` | Bills |
| `deposits` | Money paid by members |

## 🔌 API

| Method | Path | Use |
|---|---|---|
| POST | `/api/login` | Log in |
| POST | `/api/users` | Set member login (admin) |
| GET, POST, PUT, DELETE | `/api/members` | Members |
| GET, POST, PUT, DELETE | `/api/food` | Bazar |
| GET, POST, PUT, DELETE | `/api/utility` | Bills |
| GET, POST, PUT, DELETE | `/api/deposits` | Deposits |
| GET | `/api/meals/:date` | One day’s meals |
| GET | `/api/meals-month/:month` | One month’s meals |
| PUT | `/api/meals/:date/:memberId` | Update meals (admin) |
| GET | `/api/summary/:month` | Totals and balances |

---

## ❓ FAQ

**Can a member change their meals?**
No. Only the admin can.

**A member forgot their password?**
Admin taps 🔑 and sets a new one.

**Can I fix a wrong entry?**
Yes. Use ✏️ to edit or 🗑️ to delete. For meals, use + and −.

**What happens to a removed member?**
They cannot log in. Their old records stay.

## 🛠️ Common problems

| Problem | Fix |
|---|---|
| `npm is not recognized` | Install Node.js, then restart the PC |
| `START.bat is not recognized` | Open the `MealEase` folder first |
| Database password error | Use the PostgreSQL install password |
| `cloudflared is not recognized` | Reopen the terminal |
| Login blocked | Wait 15 minutes |
| Online app opens slowly | Wait about a minute |

## 🔒 Safety

- ⚠️ Never upload or share `.env`
- - 🔑 Use a strong admin password
- 👤 Give every member a separate login
- 🔑 Use a strong admin password
- 👤 Give every member a separate loginle. It holds your passwords.
