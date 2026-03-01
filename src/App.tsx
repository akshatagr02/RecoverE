import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DocumentDetail from './pages/DocumentDetail';
import GeneratedDocumentDetail from './pages/GeneratedDocumentDetail';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/document/:id" element={<DocumentDetail />} />
          <Route path="/generate/:documentName" element={<GeneratedDocumentDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}
