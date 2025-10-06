# To-Do SIS 📝

A modern, responsive to-do list application built with React, TypeScript, and Tailwind CSS. Stay organized and get things done with a clean, intuitive interface that works seamlessly across all devices.

![To-Do SIS](./public/ToDo-SIS.svg)

## ✨ Features

- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **🌙 Dark/Light Mode**: Toggle between dark and light themes with smooth transitions
- **💾 Local Storage**: Your tasks persist between browser sessions
- **✏️ Inline Editing**: Edit tasks directly with keyboard shortcuts (Enter to save, Escape to cancel)
- **🔍 Smart Filtering**: View all tasks, active tasks, or completed tasks
- **🗑️ Bulk Actions**: Clear all completed tasks at once
- **⚡ Real-time Updates**: Instant feedback with smooth animations and transitions
- **🎨 Modern UI**: Clean, professional design with hover effects and micro-interactions
- **♿ Accessible**: Built with accessibility best practices

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/To-Do-SIS.git
   cd To-Do-SIS
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application running.

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## 🏗️ Built With

- **[React 18](https://reactjs.org/)** - A JavaScript library for building user interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript
- **[Vite](https://vitejs.dev/)** - Next generation frontend tooling
- **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework
- **[PostCSS](https://postcss.org/)** - A tool for transforming CSS with JavaScript
- **[ESLint](https://eslint.org/)** - Static code analysis tool

## 📁 Project Structure

```
To-Do-SIS/
├── public/
│   └── ToDo-SIS.svg          # App icon
├── src/
│   ├── components/
│   │   └── TaskItem.tsx      # Individual task component
│   ├── types/
│   │   └── Task.ts           # TypeScript type definitions
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # Application entry point
│   ├── index.css             # Global styles and Tailwind imports
│   └── vite-env.d.ts         # Vite environment types
├── index.html                # HTML template
├── package.json              # Project dependencies and scripts
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
└── postcss.config.js         # PostCSS configuration
```

## 🎯 Usage

### Adding Tasks
- Type your task in the input field at the top
- Press Enter or click the "Add Task" button
- Tasks appear at the top of the list with the newest first

### Managing Tasks
- **Complete**: Click the checkbox to mark a task as completed
- **Edit**: Click the edit icon (pencil) to modify a task
- **Delete**: Click the delete icon (trash) to remove a task
- **Filter**: Use the filter buttons to view all, active, or completed tasks

### Theme Toggle
- Click the sun/moon icon in the top-right corner to switch between light and dark modes
- Your theme preference is automatically saved

### Bulk Actions
- Use "Clear Completed" button to remove all completed tasks at once
- The button shows the count of completed tasks

## 💡 Key Features Explained

### Local Storage Persistence
All your tasks are automatically saved to your browser's local storage, so they'll be there when you return to the app.

### Responsive Design
The app adapts to different screen sizes:
- **Desktop**: Full-width layout with hover effects
- **Tablet**: Optimized spacing and touch-friendly buttons
- **Mobile**: Stacked layout with larger touch targets

### Keyboard Shortcuts
- **Enter**: Save changes when editing a task
- **Escape**: Cancel editing and revert changes
- **Tab**: Navigate between interactive elements

## 🔧 Customization

### Styling
The app uses Tailwind CSS for styling. You can customize:
- Colors and themes in `tailwind.config.js`
- Global styles and custom scrollbar in `src/index.css`
- Component-specific styles in the respective `.tsx` files
- Dark mode classes are automatically applied via Tailwind's `dark:` prefix

### Adding Features
The codebase is well-structured for adding new features:
- Task interface and types are defined in `src/types/Task.ts`
- Main application logic and state management in `src/App.tsx`
- Individual task rendering and interactions in `src/components/TaskItem.tsx`
- Local storage key is configurable via `STORAGE_KEY` constant

### Configuration Files
- `vite.config.ts` - Vite bundler configuration
- `tsconfig.json` - TypeScript compiler options with strict mode
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS plugins (Tailwind + Autoprefixer)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```
The built files will be in the `dist/` directory, ready for deployment.

### Deployment Options
- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions to deploy the built files
- **Any static hosting**: Upload the contents of `dist/` folder

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Maintain responsive design principles
- Add proper error handling
- Update types when adding new features

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Icons from [Heroicons](https://heroicons.com/)
- Design inspiration from modern productivity apps
- Built with love using modern web technologies
- Thanks to the React, TypeScript, and Tailwind CSS communities

## 📈 Performance

- **Bundle Size**: Optimized with Vite's tree-shaking
- **Loading Speed**: Fast initial load with minimal dependencies
- **Runtime Performance**: Efficient React rendering with proper state management
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🐛 Known Issues

- None currently reported. Please [open an issue](https://github.com/your-username/To-Do-SIS/issues) if you find any bugs.

## 🔮 Future Enhancements

- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Task priority levels
- [ ] Export/import functionality
- [ ] Drag and drop reordering
- [ ] Search functionality
- [ ] Task statistics dashboard

---

**Happy organizing! 🎉**
