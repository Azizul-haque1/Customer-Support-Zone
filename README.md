# Customer Support Zone

A clean and responsive **React-based Customer Support Dashboard** designed to manage customer tickets, track task progress, and show real-time updates with toast notifications.

Live Demo: [https://customer-support-zone-apps.netlify.app/](https://customer-support-zone-apps.netlify.app/)

---

## 📌 Overview

The **Customer Support Zone** provides a streamlined interface to:

* View and manage customer tickets
* Move tickets into the **In Progress** section
* Mark tasks as **Resolved**
* Automatically update counts for In Progress and Resolved
* Display non-intrusive toast notifications using **React-Toastify**

This project replicates a professional helpdesk workflow using static JSON ticket data.

---

## ✨ Features

### 🔹 Navbar

* Includes brand/logo and menu items
* "New Ticket" button (UI only)

### 🔹 Banner Section

* Gradient background design inspired by Figma
* Displays dynamic stats: **In Progress** and **Resolved** counts

### 🔹 Ticket List

* Renders 10–15 tickets with key details:

  * id, title, description, customer, priority, status, createdAt
* Cards displayed in a responsive two‑column layout

### 🔹 Task Status Panel

* Clicking a ticket moves it to the **Task Status** section
* Toast notification displayed
* In Progress count updates automatically

### 🔹 Task Completion Flow

When a task is marked **Complete**:

* Removed from Task Status
* Added to Resolved list
* In Progress decreases
* Resolved increases
* Removed from the main ticket list
* Toast notification shown

### 🔹 Footer

* Styled to match the Figma layout

### 🔹 Fully Responsive

Optimized for mobile, tablet, and desktop.

### 🔹 React-Toastify Integration

All alerts replaced with smooth, modern toast messages.

---

## 🛠️ Tech Stack

* **React**
* **React-Toastify**
* **CSS / Tailwind / Custom Styling**
* **JSON data** for tickets
* **Netlify** for deployment

---

## 📂 Project Structure

```
src/
 ├── components/
 ├── data/tickets.json
 ├── App.js
 ├── index.js
 ├── styles/
```

---

## ▶️ Running the Project Locally

```bash
git clone <repo-url>
cd customer-support-zone
npm install
npm start
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**.

---
