import React, { useState } from 'react';
import { GoogleGenAI, GroundingChunk } from "@google/genai";
import { MapPin, Loader2, AlertTriangle, ExternalLink } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { useLanguage, languages } from '../context/LanguageContext';

interface NearestCenterFinderProps {
  documentTitle: string;
}

export default function NearestCenterFinder({ documentTitle }: NearestCenterFinderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [groundingChunks, setGroundingChunks] = useState<GroundingChunk[]>([]);
  const { language } = useLanguage();

  const [manualLocation, setManualLocation] = useState('');
  const [showManualInput, setShowManualInput] = useState(false);

  const handleFindCenter = async (useManual = false) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setGroundingChunks([]);

    const fetchCenters = async (lat?: number, lng?: number, locationName?: string) => {
      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error("Gemini API Key not found");
        }

        const genAI = new GoogleGenAI({ apiKey });
        const targetLang = languages.find(l => l.code === language)?.name || 'English';
        
        let prompt = `Find the nearest official center or office where I can get help with recovering my lost ${documentTitle}. Provide the name, address, and if possible, contact number. The response MUST be in ${targetLang} language.`;
        
        if (locationName) {
          prompt += ` The user is located in ${locationName}.`;
        }

        const config: any = {
          tools: [{ googleMaps: {} }],
        };

        if (lat && lng) {
          config.toolConfig = {
            retrievalConfig: {
              latLng: {
                latitude: lat,
                longitude: lng
              }
            }
          };
        }

        const response = await genAI.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: config,
        });

        const text = response.text;
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

        if (text) {
          setResult(text);
          setGroundingChunks(chunks);
        } else {
          setError("Could not find any nearby centers. Please try searching manually.");
        }
      } catch (err) {
        console.error("Error finding center:", err);
        setError("Failed to find nearby centers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (useManual) {
      if (!manualLocation.trim()) {
        setError("Please enter a location.");
        setLoading(false);
        return;
      }
      await fetchCenters(undefined, undefined, manualLocation);
      return;
    }

    if (!navigator.geolocation) {
      setError("Geolocation is not supported. Please enter your location manually.");
      setShowManualInput(true);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchCenters(position.coords.latitude, position.coords.longitude);
      },
      (err) => {
        console.error("Geolocation error:", err);
        setError("Unable to retrieve your location. Please enter it manually.");
        setShowManualInput(true);
        setLoading(false);
      }
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm"
    >
      {/* ... rest of the component */}
      <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
        <span className="bg-indigo-100 text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">
          <MapPin className="w-4 h-4" />
        </span>
        Find Nearest Help Center
      </h2>
      
      <p className="text-slate-600 mb-6">
        Locate the nearest official center for <strong>{documentTitle}</strong> assistance based on your current location.
      </p>

      {!result && !loading && !showManualInput && (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => handleFindCenter(false)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center font-medium shadow-sm w-full sm:w-auto"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Use Current Location
          </button>
          <button
            onClick={() => setShowManualInput(true)}
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
          >
            Enter location manually
          </button>
        </div>
      )}

      {showManualInput && !result && !loading && (
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={manualLocation}
              onChange={(e) => setManualLocation(e.target.value)}
              placeholder="Enter city or area (e.g., Koramangala, Bangalore)"
              className="flex-grow px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleFindCenter(true)}
            />
            <button
              onClick={() => handleFindCenter(true)}
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors font-medium shadow-sm whitespace-nowrap"
            >
              Search
            </button>
          </div>
          <button
            onClick={() => { setShowManualInput(false); setError(null); }}
            className="text-slate-500 hover:text-slate-700 text-sm font-medium self-start"
          >
            Cancel
          </button>
        </div>
      )}

      {loading && (
        <div className="flex items-center text-indigo-600">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span>Locating nearest centers...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl flex items-start mb-4">
          <AlertTriangle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="prose prose-slate max-w-none">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
          
          {groundingChunks.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Sources & Locations:</h4>
              <ul className="space-y-2">
                {groundingChunks.map((chunk, index) => {
                  if (chunk.web?.uri) {
                    return (
                      <li key={index}>
                        <a 
                          href={chunk.web.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-indigo-600 hover:underline flex items-center"
                        >
                          {chunk.web.title || "View Source"}
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      </li>
                    );
                  }
                  if (chunk.maps?.uri) {
                    return (
                      <li key={index}>
                        <a 
                          href={chunk.maps.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-indigo-600 hover:underline flex items-center"
                        >
                          {chunk.maps.title || "View on Google Maps"}
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      </li>
                    );
                  }
                  return null;
                })}
              </ul>
            </div>
          )}
          
          <button
            onClick={() => handleFindCenter(false)}
            className="text-indigo-600 text-sm font-medium hover:text-indigo-800 mt-2"
          >
            Update Location & Search Again
          </button>
        </div>
      )}
    </motion.div>
  );
}
