# 🛒 Discount Module – Playtorium Take-Home Assignment

This project implements a **discount calculation module** with a clean and modern UI using **React + TypeScript + Tailwind + shadcn/ui**.

The goal is to apply multiple discount types following strict rules and an exact calculation order.

---

## 📌 Features

### ✔ Supported Discount Types
- **Coupon**
  - Fixed amount (e.g., -50 THB)
  - Percentage (e.g., 10%)
- **On Top**
  - Category discount (e.g., Clothing 15%)
  - Member points (max 20% of total)
- **Seasonal**
  - Discount every X amount (e.g., every 300 → -40)

---

## 📏 Discount Rules (Important)
- You may apply **only 1 campaign per type**
- Calculation **must follow this order**:

1. Coupon  
2. On Top  
3. Seasonal  

All calculations in this project follow this rule strictly.

---

## 🎨 UI / Tech Stack
- **React + TypeScript**
- **Vite**
- **TailwindCSS**
- **shadcn/ui** (Card, Button, Badge, Separator, Label)
- Fully responsive, clean, interview-ready design

---

## 🚀 Getting Started

```sh
npm install
npm run dev

🧮 How It Works

The module accepts:

A list of items

A list of applied campaigns

It returns:

Final calculated price

A breakdown of each discount applied

🧩 Project Structure
src/
  DiscountUI.tsx        # Main UI + discount logic
  components/ui/...     # shadcn/ui components

📝 Author

Phawin Thongsen
Take-home assignment for Playtorium