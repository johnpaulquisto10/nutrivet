# NutriVet Frontend

Production-ready React frontend for the Veterinary Nutrition and Animal Health Management System, developed in collaboration with the Department of Agriculture – Bureau of Animal Industry (DA-BAI).

## Technology Stack

- **React 18** - UI library with Hooks and Context API
- **Vite** - Fast build tool and development server
- **TailwindCSS v3** - Utility-first CSS framework (local build)
- **React Router v6** - Page navigation and routing
- **Axios** - HTTP client for API integration with Laravel backend
- **React-Leaflet** - Interactive maps for disease report pinning
- **Recharts** - Analytics dashboard charts
- **Framer Motion** - Smooth UI transitions and animations
- **jsPDF** - PDF export functionality
- **React Icons** - Icon library

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js              # Axios configuration with interceptors
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Navbar.jsx       # Navigation bar
│   │   │   └── Layout.jsx       # Main layout wrapper
│   │   ├── UI/
│   │   │   ├── Button.jsx       # Reusable button component
│   │   │   ├── Card.jsx         # Card component with animations
│   │   │   ├── Input.jsx        # Input field component
│   │   │   └── Modal.jsx        # Modal dialog component
│   │   └── ProtectedRoute.jsx   # Route protection component
│   ├── context/
│   │   └── AuthContext.jsx      # Authentication context provider
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Login.jsx        # Login page
│   │   │   └── Register.jsx    # Registration page
│   │   ├── user/
│   │   │   ├── Dashboard.jsx    # User dashboard
│   │   │   ├── Animals.jsx      # Animal management
│   │   │   ├── Report.jsx       # Disease reporting
│   │   │   ├── MapView.jsx      # Map view of reports
│   │   │   └── Profile.jsx      # User profile
│   │   └── admin/
│   │       ├── AdminDashboard.jsx # Admin dashboard with analytics
│   │       ├── Users.jsx        # User management
│   │       ├── Feeds.jsx        # Feeds management
│   │       ├── Reports.jsx      # Report management
│   │       └── Advisories.jsx   # Advisories management
│   ├── router/
│   │   └── AppRouter.jsx        # Application routing
│   ├── utils/
│   │   └── leafletFix.js        # Leaflet icon fix
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles
├── tailwind.config.js           # TailwindCSS configuration
├── vite.config.js               # Vite configuration
└── package.json                 # Dependencies

```

## Features

### User Features (Farmer/Livestock Owner)
- User authentication (Login/Register)
- Personal dashboard with statistics
- Animal management (CRUD operations)
- Disease reporting with photo upload and map pinning
- Interactive map view of reports
- Profile management
- Advisory notifications

### Admin Features (Veterinarian/DA-BAI Officer)
- Admin dashboard with analytics charts
- User management (CRUD)
- Feeds database management
- Report management with status updates
- Advisories posting
- PDF and CSV export functionality
- Interactive map with clustered markers

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The application will run on `http://localhost:3000`

## Configuration

### API Endpoint
The API base URL is configured in `src/api/axios.js`. Default is:
```
http://127.0.0.1:8000/api/v1
```

### Authentication
The application uses Laravel Sanctum for authentication. Tokens are stored in localStorage and automatically included in API requests via Axios interceptors.

## API Endpoints Expected

### Authentication
- `POST /api/v1/login` - User login
- `POST /api/v1/register` - User registration

### Animals
- `GET /api/v1/animals` - Get user's animals
- `POST /api/v1/animals` - Create animal
- `PUT /api/v1/animals/{id}` - Update animal
- `DELETE /api/v1/animals/{id}` - Delete animal

### Reports
- `GET /api/v1/reports` - Get user's reports
- `POST /api/v1/reports` - Create report (with FormData for photo)
- `PUT /api/v1/reports/{id}` - Update report status
- `GET /api/v1/admin/reports` - Get all reports (admin)

### Feeds
- `GET /api/v1/feeds` - Get feeds
- `POST /api/v1/feeds` - Create feed
- `PUT /api/v1/feeds/{id}` - Update feed
- `DELETE /api/v1/feeds/{id}` - Delete feed

### Advisories
- `GET /api/v1/advisories` - Get advisories
- `POST /api/v1/advisories` - Create advisory
- `PUT /api/v1/advisories/{id}` - Update advisory
- `DELETE /api/v1/advisories/{id}` - Delete advisory

### Admin
- `GET /api/v1/admin/users` - Get all users
- `POST /api/v1/admin/users` - Create user
- `PUT /api/v1/admin/users/{id}` - Update user
- `DELETE /api/v1/admin/users/{id}` - Delete user

### Profile
- `PUT /api/v1/profile` - Update user profile

## Design System

### Colors
The application uses a DA-BAI inspired color scheme:
- **Primary Green**: `#22c55e` - Main brand color
- **Gold**: `#f59e0b` - Accent color for important elements
- Responsive color variants available from 50-900

### Components
All UI components are built with TailwindCSS and support:
- Responsive design (mobile, tablet, desktop)
- Smooth animations with Framer Motion
- Consistent styling and spacing
- Accessibility considerations

## Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Notes

- Map functionality requires Leaflet CSS and proper icon configuration
- Photo uploads use FormData for multipart/form-data requests
- PDF exports use jsPDF library
- Charts use Recharts library with responsive design
- All routes are protected except login/register

## License

Developed for Department of Agriculture – Bureau of Animal Industry (DA-BAI)
