# Satyam Plast - Import Export MERN Application

A complete MERN stack application for **Satyam Plast**, a leading import-export company specializing in plastic products and industrial materials.

## 🏢 Company Information

**Satyam Plast**  
📧 Email: satyamplast7@gmail.com  
📞 Phone: +91 6356059940  
📍 Address: Plot No. 1/G, Golden Industrial Area, Survey No. 216, Paiki 2, Nr. Ribda Railway Station, Gundasara, Gondal, Rajkot, Gujarat 360311

## 🚀 Features

### Public Website
- **Modern Landing Page** with hero section and company overview
- **Product Catalog** with search, filters, and pagination
- **Product Details** with image gallery and enquiry forms
- **About Us** page with company story and mission
- **Contact Page** with enquiry form and company details
- **Responsive Design** optimized for all devices

### Admin Panel
- **Dashboard** with business metrics and quick actions
- **Product Management** with CRUD operations and image upload
- **Enquiry Management** with status tracking and filtering
- **Excel Export** for products and enquiries
- **Secure Authentication** with JWT tokens

### Technical Features
- **Email Notifications** for new enquiries
- **File Upload** with image optimization
- **Advanced Search** and filtering capabilities
- **Pagination** for large datasets
- **Error Handling** and loading states
- **Mobile-First** responsive design

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API communication
- **React Hot Toast** for notifications

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** authentication
- **Multer** for file uploads
- **Nodemailer** for email notifications
- **ExcelJS** for Excel export

## 📁 Project Structure

```
Satyam Plast/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── utils/          # Utility functions
│   │   └── assets/         # Static assets
│   ├── public/             # Public assets
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/        # Request handlers
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── uploads/            # File uploads
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Satyam Plast"
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   npm run seed
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Admin Panel: http://localhost:3000/admin

## ⚙️ Configuration

### Backend Environment Variables (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/satyam-plast
JWT_SECRET=your-super-secret-jwt-key-here

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Admin Email
ADMIN_EMAIL=satyamplast7@gmail.com
```

### Frontend Environment Variables (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 👤 Default Admin Credentials

- **Email**: admin@satyamplast.com
- **Password**: admin123

## 📊 API Endpoints

### Public API
- `GET /api/products` - Get products with filters
- `GET /api/products/:slug` - Get product by slug
- `POST /api/enquiries` - Submit enquiry

### Admin API
- `POST /api/admin/auth/login` - Admin login
- `GET /api/admin/auth/me` - Get current admin
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/enquiries` - Get all enquiries
- `PUT /api/admin/enquiries/:id` - Update enquiry
- `GET /api/admin/*/export/excel` - Export to Excel

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue theme for professional appearance
- **Dark Header**: Dark navigation for white logo compatibility
- **Responsive**: Mobile-first design approach

### UI Components
- **Modern Cards** with hover effects
- **Loading Skeletons** for better UX
- **Toast Notifications** for user feedback
- **Modal Dialogs** for forms and confirmations
- **Pagination** for large datasets

## 📱 Responsive Design

- **Mobile**: Optimized for smartphones
- **Tablet**: Touch-friendly interface
- **Desktop**: Full-featured experience
- **Ultra-wide**: Efficient use of large screens

## 🔒 Security Features

- **JWT Authentication** for admin access
- **Input Validation** on both frontend and backend
- **File Upload Security** with type and size restrictions
- **CORS Configuration** for API security
- **Environment Variables** for sensitive data

## 📧 Email Integration

- **Automatic Notifications** for new enquiries
- **SMTP Configuration** with popular email providers
- **HTML Email Templates** with company branding
- **Error Handling** for email delivery issues

## 📈 Performance Optimizations

- **Code Splitting** with React Router
- **Image Optimization** for faster loading
- **Database Indexing** for efficient queries
- **Caching Strategies** for API responses
- **Bundle Optimization** with Vite

## 🧪 Testing

### Backend Testing
```bash
cd server
npm test
```

### Frontend Testing
```bash
cd client
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB database
2. Configure environment variables
3. Deploy to hosting service (Heroku, DigitalOcean, etc.)
4. Set up domain and SSL certificate

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Configure routing for SPA
4. Set up custom domain

## 📝 Development Guidelines

### Code Style
- Use ESLint and Prettier for consistent formatting
- Follow React best practices and hooks patterns
- Implement proper error handling
- Write meaningful commit messages

### Database Design
- Use proper indexing for performance
- Implement data validation with Mongoose
- Follow MongoDB best practices
- Regular backup strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary software developed for Satyam Plast.

## 📞 Support

For technical support or questions:
- Email: satyamplast7@gmail.com
- Phone: +91 6356059940

## 🔄 Version History

- **v1.0.0** - Initial release with core features
- Complete MERN stack implementation
- Admin panel with full CRUD operations
- Email integration and Excel export
- Responsive design and mobile optimization

---

**Built with ❤️ for Satyam Plast Import-Export Solutions**"# satyamplast" 
