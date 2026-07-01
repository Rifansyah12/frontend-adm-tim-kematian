# Frontend (React + Vite)

Tech stack

- React
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- React Hook Form
- TanStack Table
- TanStack Query
- Recharts
- Lucide icons

Quick setup

```bash
# from project root
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Notes

- Use shadcn/ui components and Tailwind utility classes
- Implement global layout with Sidebar + Topbar
- Add theme (dark mode) support via CSS variables or class toggle
- Create reusable components: Card, DataTable, Modal, Toast
- Use TanStack Query for server state and caching
