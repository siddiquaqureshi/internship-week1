# React Counter App

A simple counter app built with React, demonstrating component state and lifecycle management.

## Features

- Increment, decrement, and reset the count
- Count persists across page refreshes using `localStorage`
- Browser tab title updates dynamically to show the current count

## Concepts Used

- **useState** – manages the count value
- **useEffect** – syncs the count to `localStorage` and updates the document title whenever the count changes

## How to Run

\`\`\`bash
npm install
npm run dev
\`\`\`

Then open `http://localhost:5173/` in your browser.