import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { documents } from '../data/documents';
import { ArrowLeft } from 'lucide-react';
import DocumentGuide from '../components/DocumentGuide';

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>();
  const document = documents.find(d => d.id === id);

  if (!document) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950">
        <h2 className="text-2xl font-bold text-slate-100 mb-4">Document Not Found</h2>
        <Link to="/" className="text-indigo-400 hover:underline flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
    );
  }

  return <DocumentGuide document={document} />;
}
