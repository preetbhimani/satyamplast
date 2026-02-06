# Satyam Plast Backend

Backend API for Satyam Plast Import-Export MERN Application.

## Features

- **Public API**: Product listing, product details, enquiry submission
- **Admin Authentication**: JWT-based authentication
- **Product Management**: CRUD operations with image upload
- **Enquiry Management**: View, update, delete enquiries
- **Excel Export**: Export products and enquiries to Excel
- **Email Notifications**: Automatic email on new enquiries
- **Advanced Filtering**: Search, pagination, date ranges
- **File Upload**: Multer-based image upload for products

## Tech Stack

- Node.js + Express (ES Modules)
- MongoDB + Mongoose
- JWT Authentication
- Multer (File Upload)
- Nodemailer (SMTP)
- ExcelJS (Excel Export)

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running
   ```

4. **Seed Database**
   ```bash
   npm run seed
   ```

5. **Start Server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Public API
- `GET /api/products` - Get products with filters
- `GET /api/products/:slug` - Get product by slug
- `POST /api/enquiries` - Submit enquiry

### Admin Authentication
- `POST /api/admin/auth/login` - Admin login
- `GET /api/admin/auth/me` - Get current admin

### Admin Products
- `GET /api/admin/products` - Get all products (filtered)
- `GET /api/admin/products/:id` - Get product by ID
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/products/export/excel` - Export products to Excel

### Admin Enquiries
- `GET /api/admin/enquiries` - Get all enquiries (filtered)
- `GET /api/admin/enquiries/:id` - Get enquiry by ID
- `PUT /api/admin/enquiries/:id` - Update enquiry status
- `DELETE /api/admin/enquiries/:id` - Delete enquiry
- `GET /api/admin/enquiries/export/excel` - Export enquiries to Excel

## Query Parameters

### Products
- `page`, `limit` - Pagination
- `search` - Search in name/description
- `category` - Filter by category
- `status` - Filter by status (admin only)

### Enquiries
- `page`, `limit` - Pagination
- `search` - Search in name/company/email
- `status` - Filter by status
- `country` - Filter by country
- `company` - Filter by company
- `productId` - Filter by product
- `startDate`, `endDate` - Date range filter

## Default Admin Credentials

- **Email**: admin@satyamplast.com
- **Password**: admin123

## File Upload

Images are uploaded to `/uploads/products/` and served statically at `/uploads/products/filename`.

## Email Configuration

Configure SMTP settings in `.env` for automatic enquiry notifications to `satyamplast7@gmail.com`.

## Project Structure

```
server/
├── controllers/     # Request handlers
├── middleware/      # Authentication & error handling
├── models/         # Mongoose schemas
├── routes/         # API routes
├── scripts/        # Database seeding
├── uploads/        # File uploads
├── utils/          # Utilities (email, excel, pagination)
└── server.js       # Main application file
```