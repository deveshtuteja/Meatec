# Task Management App

A complete task management application built with React, TypeScript, and Tailwind CSS featuring mock authentication and full CRUD operations.

## 🚀 Features

- ✅ **Complete Authentication Flow** - Mock JWT-based login/logout
- ✅ **Task CRUD Operations** - Create, read, update, delete tasks
- ✅ **Task Status Management** - Todo, In Progress, Completed
- ✅ **Dark Mode Support** - Toggle between light and dark themes
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Task Filtering** - Filter by status or view all tasks
- ✅ **Task Statistics** - Dashboard with task counts by status
- ✅ **Persistent Storage** - LocalStorage for data persistence
- ✅ **Loading States** - Realistic API simulation with loading indicators
- ✅ **Error Handling** - User-friendly error messages
- ✅ **TypeScript** - Full type safety throughout the application

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context + useReducer
- **Icons**: Lucide React
- **Mock API**: Custom service with localStorage persistence

## 📦 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd task-management-app

# Install dependencies
npm install
```

### 2. Install Tailwind CSS

```bash
# Install Tailwind and dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

### 4. Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## 🔑 Login Credentials

- **Username**: `test`
- **Password**: `test123`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard with task management
│   ├── LoginPage.tsx    # Authentication form
│   ├── TaskCard.tsx     # Individual task display
│   └── TaskForm.tsx     # Create/edit task modal
├── context/
│   └── AppContext.tsx   # Global state management
├── services/
│   └── mockApi.ts       # Mock API service
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Main app component
├── main.tsx             # React entry point
└── index.css            # Global styles with Tailwind
```

## 🎯 Mock API Endpoints

The application simulates the following API endpoints:

| Method | Endpoint     | Description          |
| ------ | ------------ | -------------------- |
| POST   | `/login`     | User authentication  |
| GET    | `/tasks`     | Fetch all tasks      |
| POST   | `/tasks`     | Create new task      |
| PUT    | `/tasks/:id` | Update existing task |
| DELETE | `/tasks/:id` | Delete task          |

## 💾 Data Persistence

The app uses localStorage to simulate a backend database:

- **Authentication**: JWT token stored in `mockAuthToken`
- **Tasks**: Task data stored in `mockTasks`
- **Theme**: Dark mode preference in `darkMode`

## 🎨 UI/UX Features

### Dashboard

- Task statistics with counts by status
- Filter tasks by status (All, Todo, In Progress, Completed)
- Responsive grid layout for task cards
- Empty states with helpful messages
- Loading states with spinners

### Task Management

- Modal forms for creating/editing tasks
- Inline actions (edit/delete) on each task card
- Status indicators with colors and icons
- Confirmation dialogs for destructive actions

### Theme Support

- Toggle between light and dark modes
- Persistent theme preference
- Consistent styling across all components

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy with default settings

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Or connect your GitHub repo for automatic deployments

## 🧪 Sample Data

The app comes with sample tasks to demonstrate functionality:

1. **Setup Development Environment** (Completed)
2. **Design UI Components** (In Progress)
3. **Implement Authentication** (Todo)

## 🔧 Customization

### Adding New Task Fields

1. Update the `Task` interface in `src/types/index.ts`
2. Modify the `TaskForm` component to include new fields
3. Update the `TaskCard` component to display new data
4. Adjust the mock API service accordingly

### Styling Modifications

The app uses Tailwind CSS for styling. Key areas to customize:

- **Colors**: Update color classes throughout components
- **Layout**: Modify grid and flexbox classes
- **Responsive**: Adjust breakpoint-specific classes
- **Dark Mode**: Update dark: prefixed classes

### State Management

The app uses React Context with useReducer. To extend:

1. Add new action types to the `Action` union in `types/index.ts`
2. Handle new actions in the `appReducer` function
3. Create action creators for complex operations

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help with setup, please open an issue in the repository.
