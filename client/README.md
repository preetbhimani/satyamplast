# Satyam Plast Frontend

React frontend application for Satyam Plast Import-Export company.

## Features

### Public Website
- **Home Page**: Hero section, company intro, mission/vision, featured products
- **Products Page**: Product listing with search, filters, and pagination
- **Product Detail**: Individual product pages with image gallery and enquiry form
- **About Us**: Company story, mission, vision, and why choose us
- **Contact**: Contact form with company information

### Admin Panel
- **Dashboard**: Statistics and quick actions
- **Product Management**: CRUD operations with image upload
- **Enquiry Management**: View, update status, and export enquiries
- **Authentication**: JWT-based admin login
- **Excel Export**: Export products and enquiries to Excel

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Pagination.jsx
│   │   └── ProductCard.jsx
│   ├── layout/             # Layout components
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── admin/              # Admin-specific components
│   │   ├── AdminLayout.jsx
│   │   ├── AdminSidebar.jsx
│   │   └── AdminHeader.jsx
│   └── EnquiryForm.jsx     # Enquiry form component
├── pages/
│   ├── Home.jsx            # Public home page
│   ├── Products.jsx        # Products listing
│   ├── ProductDetail.jsx   # Product detail page
│   ├── About.jsx           # About us page
│   ├── Contact.jsx         # Contact page
│   └── admin/              # Admin pages
│       ├── AdminLogin.jsx
│       ├── AdminDashboard.jsx
│       ├── AdminProducts.jsx
│       ├── AdminProductForm.jsx
│       ├── AdminEnquiries.jsx
│       └── AdminEnquiryDetail.jsx
├── contexts/
│   └── AuthContext.jsx     # Authentication context
├── utils/
│   └── api.js              # Axios configuration
├── App.jsx                 # Main app component
├── main.jsx                # Entry point
└── index.css               # Global styles
```

## Key Features

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly navigation
- Optimized for all screen sizes

### Performance
- Code splitting with React Router
- Lazy loading of images
- Optimized bundle size with Vite
- Efficient re-renders with proper state management

### User Experience
- Loading states and skeletons
- Error handling and toast notifications
- Smooth animations and transitions
- Accessible design with proper ARIA labels

### Admin Features
- Secure authentication with JWT
- File upload with drag & drop
- Advanced filtering and search
- Excel export functionality
- Real-time status updates

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api`.

### Public Endpoints
- `GET /products` - Product listing
- `GET /products/:slug` - Product details
- `POST /enquiries` - Submit enquiry

### Admin Endpoints
- `POST /admin/auth/login` - Admin login
- `GET /admin/auth/me` - Get current admin
- `GET /admin/products` - Get products (admin)
- `POST /admin/products` - Create product
- `PUT /admin/products/:id` - Update product
- `DELETE /admin/products/:id` - Delete product
- `GET /admin/enquiries` - Get enquiries
- `PUT /admin/enquiries/:id` - Update enquiry
- `GET /admin/*/export/excel` - Export to Excel

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Admin Credentials

- **Email**: admin@satyamplast.com
- **Password**: admin123

## Styling

The application uses Tailwind CSS with a custom configuration:

- **Primary Colors**: Blue theme for branding
- **Dark Header**: Dark theme for navbar (white logo compatibility)
- **Custom Components**: Reusable component classes
- **Responsive Breakpoints**: Mobile, tablet, desktop, and ultra-wide support

## Development Guidelines

### Component Structure
- Use functional components with hooks
- Implement proper prop validation
- Follow consistent naming conventions
- Keep components focused and reusable

### State Management
- Use React Context for global state (auth)
- Local state for component-specific data
- Proper error handling and loading states

### Styling
- Use Tailwind utility classes
- Create reusable component variants
- Maintain consistent spacing and typography
- Follow responsive design principles

### Performance
- Implement proper loading states
- Use React.memo for expensive components
- Optimize images and assets
- Minimize bundle size

## Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting provider

3. **Configure routing** for single-page application (SPA)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Follow the existing code style
2. Write meaningful commit messages
3. Test thoroughly before submitting
4. Update documentation as needed