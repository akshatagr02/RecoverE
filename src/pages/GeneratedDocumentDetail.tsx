import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";
import { DocumentInfo } from '../data/documents';
import DocumentGuide from '../components/DocumentGuide';
import { FileText, Loader2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function GeneratedDocumentDetail() {
  const { documentName } = useParams<{ documentName: string }>();
  const [document, setDocument] = useState<DocumentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const generateGuide = async () => {
      if (!documentName) return;

      setLoading(true);
      setError(null);

      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error("Gemini API Key not found");
        }

        const genAI = new GoogleGenAI({ apiKey });
        
        const prompt = `
          Generate a detailed recovery guide for a lost "${documentName}" in India.
          Return ONLY a JSON object with the following structure:
          {
            "id": "generated-${documentName.toLowerCase().replace(/\s+/g, '-')}",
            "title": "${documentName}",
            "description": "A brief description of what this document is.",
            "first24Hours": [
              "Immediate action 1 (e.g., Block cards)",
              "Immediate action 2 (e.g., File FIR)"
            ],
            "recoverySteps": [
              { "title": "Step Title", "description": "Detailed step description." }
            ],
            "offlineProcess": {
              "title": "Title of offline process (e.g., Visit Local Office)",
              "steps": ["Step 1", "Step 2"],
              "locations": ["Location 1", "Location 2"]
            },
            "requiredDocuments": ["Doc 1", "Doc 2"],
            "officialLinks": [
              { "label": "Official Website Name", "url": "https://official-website-url" }
            ],
            "downloadableForms": [
              { "label": "Form Name", "url": "https://form-url.pdf", "description": "Brief description of the form" }
            ],
            "contacts": [
              { "label": "Helpline Name", "phone": "Phone Number", "email": "Email (optional)" }
            ]
          }
          Ensure the information is accurate and helpful. If specific links or contacts are unknown, provide general advice or placeholders like "Visit local office". If there are any specific PDF forms required for the process (like FIR format, affidavit format, application forms), try to include direct links to them or the page where they can be found.
        `;

        const result = await genAI.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });

        const responseText = result.text;
        if (!responseText) throw new Error("No response from AI");

        const generatedData = JSON.parse(responseText);
        
        // Add the icon manually since we can't serialize it from JSON
        const fullDocument: DocumentInfo = {
          ...generatedData,
          icon: FileText // Default icon
        };

        setDocument(fullDocument);
      } catch (err) {
        console.error("Error generating guide:", err);
        setError("Failed to generate the guide. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    generateGuide();
  }, [documentName]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
            <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-2xl animate-pulse"></div>
          </div>
          <h2 className="text-2xl font-bold text-slate-100 mb-2">Generating Recovery Guide...</h2>
          <p className="text-slate-400">
            Our AI is researching the official recovery process for <strong>{documentName}</strong>. 
            This may take a few seconds.
          </p>
        </motion.div>
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-4">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4 border border-red-500/20">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-100 mb-2">Generation Failed</h2>
        <p className="text-slate-400 mb-6 text-center max-w-md">{error || "Something went wrong."}</p>
        <Link to="/" className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-500 transition-colors flex items-center shadow-lg shadow-indigo-500/20">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
    );
  }

  return <DocumentGuide document={document} isGenerated={true} />;
}
