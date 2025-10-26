# Netflix Management System Frontend

A React-based frontend for managing Netflix shows, content processing, and production workflows.

## Features

- **Homepage**: Landing page with system overview
- **User Registration & Login**: Authentication system
- **Admin Panel**: Dashboard with system statistics
- **Show Management**: Create, edit, and manage Netflix shows
- **Content Process**: Submit and review content for approval
- **Production Management**: Track production schedules and budgets

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

## API Configuration

Update the API base URL in `src/services/api.js` to match your backend server:

```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

## Project Structure

```
src/
├── components/
│   └── Navbar.js          # Navigation component
├── pages/
│   ├── Homepage.js        # Landing page
│   ├── Login.js           # Login page
│   ├── Register.js        # Registration page
│   ├── AdminPanel.js      # Admin dashboard
│   ├── ShowManagement.js  # Show CRUD operations
│   ├── ContentProcess.js  # Content review workflow
│   └── ProductionManagement.js # Production scheduling
├── services/
│   └── api.js             # API service layer
├── App.js                 # Main app component
├── App.css                # Global styles
└── index.js               # Entry point
```

## Usage

1. Register a new account or login
2. Navigate through different sections using the navbar
3. Admin users have access to the admin panel
4. Manage shows, content, and production schedules through respective pages

## Technologies Used

- React 18
- React Router DOM
- Axios for API calls
- CSS3 for styling