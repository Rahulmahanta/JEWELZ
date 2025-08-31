# INFINITY DUBAI Electron App

A modern Electron application built with React and Tailwind CSS, featuring a beautiful login page with futuristic design elements for INFINITY DUBAI jewelry business.

## Features

- 🎨 **Modern UI**: Off-white background with gold accents
- 🔐 **Secure Login**: Hardcoded credentials for demo purposes
- 📊 **Invoice Dashboard**: Complete invoice management system
- 📝 **Invoice Generation**: Comprehensive form with signature capture
- 🔍 **Search & Filter**: Real-time search through invoices
- 📄 **Invoice Preview**: Detailed invoice view with print functionality
- 📋 **INFINITY DUBAI Template**: Professional Spanish invoice template (default)
- ✍️ **Signature Capture**: Draw or upload signatures for customer and billing person
- 💾 **SQLite Integration**: Local database for invoice storage
- ✨ **Futuristic Design**: Custom fonts and glowing animations
- 📱 **Responsive**: Works on all screen sizes
- ⚡ **Fast**: Built with React and optimized with Tailwind CSS

## Demo Credentials

- **Username**: `admin`
- **Password**: `admin123`

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jewelz-electron-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run electron-dev
   ```

## Available Scripts

- `npm start` - Start React development server
- `npm run build` - Build the React app for production
- `npm run electron` - Run Electron app (requires built React app)
- `npm run electron-dev` - Run both React dev server and Electron
- `npm run electron-pack` - Build and package the Electron app

## Project Structure

```
infinity-dubai-electron-app/
├── public/
│   ├── index.html          # Main HTML file
│   └── electron.js         # Electron main process
├── src/
│   ├── components/
│   │   ├── Login.js        # Login page component
│   │   ├── Dashboard.js    # Invoice dashboard component
│   │   ├── InvoicePreview.js # Invoice detail view
│   │   ├── InvoiceForm.js  # Invoice generation form
│   │   ├── InvoicePreviewTemplate.js # Invoice template
│   │   ├── InfinityDubaiInvoice.js # INFINITY DUBAI template
│   │   └── Home.js         # Placeholder component
│   ├── services/
│   │   └── databaseService.js # Database service layer
│   ├── utils/
│   │   ├── database.js     # SQLite database utilities
│   │   └── pdfGenerator.js # PDF generation utilities
│   ├── App.js              # Main React app with routing
│   ├── index.js            # React entry point
│   └── index.css           # Global styles with Tailwind
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Project dependencies
```

## Design Features

### Color Scheme
- **Background**: Off-white (#FAF9F6)
- **Accents**: Gold (#D4AF37)
- **Text**: Dark gray for readability

### Typography
- **Futuristic Font**: Orbitron (Google Fonts)
- **Clean Layout**: Modern spacing and typography

### Animations
- **Glowing Button**: Subtle gold glow animation on login button
- **Hover Effects**: Smooth transitions on interactive elements
- **Focus States**: Gold ring focus indicators

## Development

The app uses:
- **React 18** for the UI framework
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Electron** for desktop app functionality

## Building for Production

1. **Build the React app**
   ```bash
   npm run build
   ```

2. **Package with Electron**
   ```bash
   npm run electron-pack
   ```

## License

This project is licensed under the MIT License.
