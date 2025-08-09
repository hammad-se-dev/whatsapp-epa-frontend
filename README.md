# WhatsApp Job Portal - Frontend

A comprehensive admin dashboard for managing the WhatsApp Job Portal automation system. This React application provides a beautiful, responsive interface for monitoring bot conversations, managing job postings, processing payments, and analyzing business metrics.

## 🚀 Features

### 📊 Dashboard Overview

- Real-time metrics and KPIs
- Revenue tracking
- Application statistics
- Quick action buttons
- Recent activity feed

### 💼 Job Management

- Review and approve/reject job postings
- View job details and requirements
- Track application counts
- Filter by status (pending, approved, rejected)

### 👥 User Management

- Monitor all WhatsApp users
- View user profiles and activity
- Track employee vs employer interactions
- Search and filter capabilities

### 💳 Payment Management

- Complete Stripe transaction history
- Payment status tracking
- Revenue analytics
- Failed payment management

### 💬 Conversation Viewer

- Real-time WhatsApp conversation monitoring
- Message history with timestamps
- User state tracking
- Direct message capabilities

### 📈 Analytics & Reports

- Interactive charts and graphs
- Revenue trends
- User growth metrics
- Job category breakdowns
- Performance insights

## 🛠 Technology Stack

- **Frontend Framework**: React 19
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Payment Processing**: Stripe
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Icons & UI**: Custom emoji-based design

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend API server running

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd whatsapp-job-portal/frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment**

   - Ensure your backend API is running on `http://localhost:3001`
   - The Vite proxy is pre-configured to forward `/api` requests

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AdminLayout.jsx  # Main admin layout with navigation
│   ├── PaymentPage.jsx  # Stripe payment processing
│   └── PaymentTest.jsx  # Payment testing interface
├── pages/              # Main application pages
│   ├── Dashboard.jsx   # Overview dashboard
│   ├── JobManagement.jsx    # Job approval system
│   ├── UserManagement.jsx   # User monitoring
│   ├── Payments.jsx    # Payment management
│   ├── Conversations.jsx    # WhatsApp chat viewer
│   └── Analytics.jsx   # Business analytics
├── App.jsx            # Main app component with routing
├── main.jsx          # Application entry point
└── index.css         # Global styles with Tailwind
```

## 🎨 Design System

### Color Palette

- **Primary**: WhatsApp Green (#25D366)
- **Secondary**: Indigo, Blue, Purple variations
- **Status Colors**: Green (success), Red (error), Yellow (warning)

### Typography

- **Font**: System fonts (system-ui, Avenir, Helvetica)
- **Scale**: Tailwind's default typography scale

### Components

- **Cards**: White background with subtle shadows
- **Buttons**: Rounded with hover states
- **Forms**: Clean inputs with focus states
- **Navigation**: Sidebar with active states

## 🔌 API Integration

The frontend expects these API endpoints:

### Dashboard

- `GET /api/admin/stats` - Dashboard metrics
- `GET /api/admin/recent-activity` - Recent activity feed

### Job Management

- `GET /api/admin/jobs` - All jobs with status
- `POST /api/admin/jobs/:id/approve` - Approve job
- `POST /api/admin/jobs/:id/reject` - Reject job

### User Management

- `GET /api/admin/users` - All users with activity data

### Payments

- `GET /api/admin/payments` - Payment transaction history
- `GET /api/stripe/public-key` - Stripe publishable key

### Conversations

- `GET /api/admin/conversations` - WhatsApp conversation history

### Analytics

- `GET /api/admin/analytics?range=week` - Analytics data

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy Options

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **AWS S3**: Upload the `dist` folder
- **Any static hosting**: Upload the `dist` folder

## 📱 Responsive Design

The admin portal is fully responsive and works on:

- **Desktop**: Full sidebar navigation
- **Tablet**: Collapsible sidebar
- **Mobile**: Mobile-first design with touch-friendly interface

## 🔐 Security

- All API requests are proxied through Vite
- Stripe payments use secure tokenization
- No sensitive data stored in frontend
- CORS properly configured

## 🛠 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- ESLint configuration included
- Consistent component structure
- Tailwind CSS for styling
- Modern React patterns with hooks

## 📊 Mock Data

The application includes comprehensive mock data for development:

- Sample job postings with various statuses
- Mock user profiles and activity
- Simulated payment transactions
- Example WhatsApp conversations
- Analytics data with realistic metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the WhatsApp Job Portal automation system.
