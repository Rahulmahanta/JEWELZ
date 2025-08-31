import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import InvoicePreview from './components/InvoicePreview';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreviewTemplate from './components/InvoicePreviewTemplate';
import InfinityDubaiInvoice from './components/InfinityDubaiInvoice';
import NewInfinityDubaiInvoice from './components/NewInfinityDubaiInvoice';
import InvoicePreviewPage from './components/InvoicePreviewPage';
import Home from './components/Home';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/invoice/:id" element={<InvoicePreview />} />
          <Route path="/home" element={<InvoiceForm />} />
                           <Route path="/invoice-preview" element={<InvoicePreviewTemplate />} />
                 <Route path="/infinity-dubai-invoice" element={<InfinityDubaiInvoice />} />
                 <Route path="/new-infinity-dubai-invoice" element={<NewInfinityDubaiInvoice />} />
                 <Route path="/invoice-preview-page" element={<InvoicePreviewPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
