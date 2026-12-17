# MealEase
# 🍛 MealEase

**Meals, bazar and balances for your mess, on your phone.**

---

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🏠 | Home | Meal rate, costs, deposits and dues |
| 👥 | Members | Add members and set their logins |
| 🍽️ | Meals | Daily breakfast, lunch and dinner counts |
| 🛒 | Bazar | Food expenses |
| 💡 | Bills | Utility costs |
| 💰 | Deposits | Cash, bKash, Nagad, Rocket, Bank |
| ⚖️ | Balances | Who has extra and who is due |
| 🌙 | Dark mode | Light and dark theme |

## 👤 Roles

- 🔑 **Admin:** adds, edits and deletes everything.
- 🙋 **Member:** sees own meals, deposits and balance, plus mess costs.

## 🧮 How money is calculated

- 🍚 **Meal rate** = total food cost ÷ total meals
- 💡 **Utility share** = total utility cost ÷ members
- 🧾 **Payable** = (your meals × meal rate) + utility share
- ⚖️ **Balance** = your deposit − payable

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

---

## 🚀 Run on Windows

1. 🟢 Install **Node.js LTS** from nodejs.org
2. 🐘 Install **PostgreSQL** and remember the password
3. 📦 Right-click the zip > **Extract All**
4. ▶️ Double-click **`START.bat`** (keep internet on)
5. 📝 First time: enter the database password, admin email and a new admin password (8+ characters)
6. 🌐 Open `http://localhost:4000` and log in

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

Share the `https://....trycloudflare.com` link. It works only while your PC is on, and it changes after a restart.

---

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

**Environment variables**

| Name | Value |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `JWT_SECRET` | 40+ random characters |
| `ADMIN_EMAIL` | Your email |
| `ADMIN_PASSWORD` | A strong password |

---

## 👥 Add members

1. Log in as admin
2. **Members** > **Add member**
3. Tap the 🔑 key icon and set an email and password
4. Send the link and login to that member

## 📲 Add to phone

- 🤖 **Android:** Chrome ⋮ > **Add to Home screen**
- 🍎 **iPhone:** Safari Share > **Add to Home Screen**

## 🛠️ Common problems

| Problem | Fix |
|---|---|
| `npm is not recognized` | Install Node.js, then restart the PC |
| `START.bat is not recognized` | Open the `MealEase` folder first |
| Database password error | Use the password set during PostgreSQL install |
| `cloudflared is not recognized` | Close and reopen the terminal |
| Online app opens slowly | The free server was asleep; wait about a minute |

## 🔒 Safety

⚠️ Never upload or share your `.env` file. It holds your passwords.
