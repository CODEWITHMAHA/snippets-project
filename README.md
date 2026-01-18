# Snippets 🧩

A **mini Next.js project** created to practice previously learned concepts and explore new topics like **CSR, SSR, and database setup with Prisma**.

This project is part of my **Day 2 Next.js learning journey**.

---

## 📌 Purpose of This Project

The goal of **Snippets** is to:

* Practice core Next.js concepts
* Understand server-side vs client-side rendering
* Learn Prisma with SQLite
* Create and manage code snippets

---

## 📚 Learning Notes (Day 2)

### 1️⃣ What is CSR and SSR in Next.js?

#### 🔹 Server-Side Rendering (SSR)

* Pages and components are rendered on the **server**
* HTML is sent to the browser
* Better for SEO and initial load

👉 In **Next.js**, components are **Server Components by default**.

---

#### 🔹 Client-Side Rendering (CSR)

* Rendering happens in the **browser** using JavaScript
* Used when interactivity, state, or browser APIs are required

---

### 2️⃣ `"use client"` Directive

To convert a **Server Component** into a **Client Component**, we use:

```
"use client"
```

* Must be written at the **top of the file**
* Enables use of:

  * `useState`
  * `useEffect`
  * event handlers

---

### 3️⃣ Prisma + SQLite Setup

Prisma is an ORM that helps interact with databases easily.

In this project:

* **Prisma** is used as the ORM
* **SQLite** is used as the database (simple & lightweight)

---

### 4️⃣ Snippet Model (Prisma Schema)

The basic Prisma model used in this project:

```
model Snippet {
  id    Int    @id @default(autoincrement())
  title String
  code  String
}
```

This model stores:

* A unique ID
* Snippet title
* Code content

---

## 🛠️ Tech Stack

* **Next.js**
* **React**
* **Prisma**
* **SQLite**
* **JavaScript / TypeScript**

---

## 🎯 What This Project Helps Me Practice

* Server vs Client Components
* When and why to use `"use client"`
* Database modeling with Prisma
* Building small, focused projects for learning

---

## 🚀 Learning Status

This project is still in progress and will be improved as I learn:

* CRUD operations
* Forms & validation
* Better UI for snippets

---

✨ *This is a learning-focused mini project built to strengthen my Next.js fundamentals.*
