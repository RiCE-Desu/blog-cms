export const initialPosts = [
  {
    id: 1,
    title: "Memulai dengan React dan Vite",
    slug: "memulai-dengan-react-dan-vite",
    excerpt: "Panduan lengkap untuk membangun aplikasi React modern menggunakan Vite sebagai build tool...",
    content: "Vite adalah build tool yang sangat cepat untuk pengembangan frontend modern. Dalam artikel ini, kita akan belajar cara menggunakan Vite dengan React untuk membuat aplikasi yang performant dan mudah dikembangkan.\n\nVite menawarkan beberapa keunggulan dibanding Create React App, seperti hot reload yang lebih cepat, bundle size yang lebih kecil, dan konfigurasi yang lebih fleksibel.\n\n## Instalasi Vite\n\nUntuk memulai project baru dengan Vite, jalankan perintah berikut:\n\n```bash\nnpm create vite@latest my-react-app --template react\ncd my-react-app\nnpm install\nnpm run dev\n```\n\n## Keunggulan Vite\n\n1. **Hot Module Replacement (HMR)** yang sangat cepat\n2. **Bundle size** yang lebih kecil\n3. **Development server** yang instant\n4. **Plugin ecosystem** yang kaya\n5. **TypeScript support** built-in\n\nDengan Vite, pengembangan aplikasi React menjadi lebih efisien dan menyenangkan.",
    author: "Admin",
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-15",
    category: "Tutorial",
    tags: ["React", "Vite", "JavaScript", "Frontend"],
    status: "published",
    featured: true,
    image: "/api/placeholder/800/400"
  },
  {
    id: 2,
    title: "Styling dengan Tailwind CSS",
    slug: "styling-dengan-tailwind-css",
    excerpt: "Belajar cara menggunakan utility-first CSS framework untuk styling yang efisien...",
    content: "Tailwind CSS adalah utility-first CSS framework yang memungkinkan kita untuk styling dengan cepat dan konsisten. Framework ini menyediakan class-class utility yang dapat dikombinasikan untuk membuat design yang unik.\n\n## Instalasi Tailwind CSS\n\n```bash\nnpm install -D tailwindcss postcss autoprefixer\nnpx tailwindcss init -p\n```\n\n## Konfigurasi\n\nTambahkan path ke file template di `tailwind.config.js`:\n\n```javascript\nmodule.exports = {\n  content: ['./src/**/*.{html,js,jsx}'],\n  theme: {\n    extend: {},\n  },\n  plugins: [],\n}\n```\n\n## Keunggulan Tailwind CSS\n\n1. **Utility-first approach** - lebih fleksibel\n2. **Purging unused CSS** - file size kecil\n3. **Responsive design** - mudah membuat responsive\n4. **Customization** - mudah dikustomisasi\n5. **Developer experience** - autocomplete di editor",
    author: "Editor",
    publishedAt: "2024-01-10",
    updatedAt: "2024-01-12",
    category: "CSS",
    tags: ["Tailwind", "CSS", "Design", "Frontend"],
    status: "published",
    featured: false,
    image: "/api/placeholder/800/400"
  },
  {
    id: 3,
    title: "State Management di React",
    slug: "state-management-di-react",
    excerpt: "Memahami berbagai cara mengelola state dalam aplikasi React...",
    content: "State management adalah salah satu aspek penting dalam pengembangan aplikasi React. Ada beberapa pendekatan yang bisa digunakan, mulai dari useState hook untuk state lokal, hingga Context API untuk state global.\n\n## Local State dengan useState\n\n```jsx\nimport { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>\n        Increment\n      </button>\n    </div>\n  );\n}\n```\n\n## Global State dengan Context API\n\n```jsx\nimport { createContext, useContext, useState } from 'react';\n\nconst AppContext = createContext();\n\nfunction AppProvider({ children }) {\n  const [user, setUser] = useState(null);\n  \n  return (\n    <AppContext.Provider value={{ user, setUser }}>\n      {children}\n    </AppContext.Provider>\n  );\n}\n\nfunction useApp() {\n  return useContext(AppContext);\n}\n```\n\n## Kapan Menggunakan State Management Library\n\n1. **Aplikasi kompleks** dengan banyak komponen\n2. **Sharing state** antar komponen yang jauh\n3. **Caching data** dari API\n4. **Debugging** yang lebih mudah\n5. **Time travel debugging**",
    author: "Admin",
    publishedAt: "2024-01-05",
    updatedAt: "2024-01-08",
    category: "Tutorial",
    tags: ["React", "State Management", "Hooks", "Context"],
    status: "draft",
    featured: false,
    image: "/api/placeholder/800/400"
  },
  {
    id: 4,
    title: "Best Practices untuk React Components",
    slug: "best-practices-react-components",
    excerpt: "Tips dan trik untuk menulis komponen React yang bersih dan maintainable...",
    content: "Menulis komponen React yang baik adalah kunci untuk aplikasi yang maintainable dan scalable. Berikut adalah beberapa best practices yang perlu diperhatikan.\n\n## 1. Single Responsibility Principle\n\nSetiap komponen harus memiliki satu tanggung jawab:\n\n```jsx\n// ❌ Komponen terlalu banyak tanggung jawab\nfunction UserDashboard() {\n  // Logic untuk user profile\n  // Logic untuk posts\n  // Logic untuk notifications\n  // Logic untuk settings\n}\n\n// ✅ Pisahkan menjadi komponen terpisah\nfunction UserDashboard() {\n  return (\n    <div>\n      <UserProfile />\n      <UserPosts />\n      <UserNotifications />\n      <UserSettings />\n    </div>\n  );\n}\n```\n\n## 2. Gunakan PropTypes atau TypeScript\n\n```jsx\nimport PropTypes from 'prop-types';\n\nfunction Button({ children, onClick, variant = 'primary' }) {\n  return (\n    <button \n      onClick={onClick}\n      className={`btn btn-${variant}`}\n    >\n      {children}\n    </button>\n  );\n}\n\nButton.propTypes = {\n  children: PropTypes.node.isRequired,\n  onClick: PropTypes.func.isRequired,\n  variant: PropTypes.oneOf(['primary', 'secondary', 'danger'])\n};\n```\n\n## 3. Custom Hooks untuk Logic Reusable\n\n```jsx\nfunction useLocalStorage(key, initialValue) {\n  const [storedValue, setStoredValue] = useState(() => {\n    try {\n      const item = window.localStorage.getItem(key);\n      return item ? JSON.parse(item) : initialValue;\n    } catch (error) {\n      return initialValue;\n    }\n  });\n\n  const setValue = (value) => {\n    try {\n      setStoredValue(value);\n      window.localStorage.setItem(key, JSON.stringify(value));\n    } catch (error) {\n      console.error(error);\n    }\n  };\n\n  return [storedValue, setValue];\n}\n```",
    author: "Senior Developer",
    publishedAt: "2023-12-28",
    updatedAt: "2024-01-02",
    category: "Tutorial",
    tags: ["React", "Best Practices", "Clean Code", "Components"],
    status: "published",
    featured: true,
    image: "/api/placeholder/800/400"
  }
];

export const categories = ["Semua", "Tutorial", "CSS", "JavaScript", "React", "Frontend"];

export const statusOptions = [
  { value: "published", label: "Published", color: "green" },
  { value: "draft", label: "Draft", color: "yellow" },
  { value: "archived", label: "Archived", color: "gray" }
];