# Customer Support Zone

A professionally designed, fully responsive **React-based Customer Support Dashboard** built to manage customer tickets, track task progress, and monitor real-time status updates. The application follows a Figma-inspired UI and integrates **React-Toastify** for modern, non-intrusive notifications.

**Live Application:** [https://customer-support-zone-apps.netlify.app/](https://customer-support-zone-apps.netlify.app/)

---

## 📌 Project Overview

The **Customer Support Zone** simulates a functional helpdesk workflow, enabling users to:

* Browse customer support tickets
* Assign tickets to the **In Progress** list
* Mark tickets as **Resolved**
* Track dynamic ticket counts
* Experience a clean, responsive interface designed for usability and clarity

This project uses static JSON data to replicate real customer ticket scenarios.

---

## ✨ Key Features

### 🔷 Intuitive Navbar

* Minimal, professional layout
* Includes brand title/logo and navigation items
* "New Ticket" button (UI only)

### 🔷 Modern Banner Section

* Figma-based gradient background
* Displays **In Progress** and **Resolved** ticket counts in real time

### 🔷 Ticket Management

* Renders 10–15 preloaded tickets containing:

  * `id`, `title`, `description`, `customer`, `priority`, `status`, `createdAt`
* Two-column responsive layout for better readability

### 🔷 Task Status Panel

* Clicking a ticket moves it to **In Progress**
* Displays a toast notification
* Real-time counter updates

### 🔷 Resolution Workflow

When a ticket is marked **Complete**:

* Removed from Task Status
* Added to the Resolved list
* In Progress count decreases
* Resolved count increases
* Ticket removed from the main list
* Confirmation shown via toast notification

### 🔷 Figma-Inspired Footer

* Clean, minimal design consistent with the overall UI

### 🔷 Fully Responsive

Optimized for:

* Mobile
* Tablet
* Desktop

### 🔷 React-Toastify Integration

* All alerts replaced with elegant toast messages
* Enhances user experience with smooth interactions

---

## 🛠️ Tech Stack

* **React** (Functional components + Hooks)
* **React-Toastify**
* **CSS / Tailwind / Custom Styles**
* **JSON-based data**
* **Netlify** for deployment

---

## 📁 Project Structure

```
src/
 ├── components/
 ├── data/tickets.json
 ├── App.js
 ├── index.js
 ├── styles/
```

---

## ▶️ Running Locally

```bash
git clone <your-repo-url>
cd customer-support-zone
npm install
npm start
```

Application runs at **[http://localhost:3000](http://localhost:3000)**.

---

## 📄 License

This project is available for personal, educational, and developmental use.
