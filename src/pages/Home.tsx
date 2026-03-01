import React from 'react';
import { Link } from 'react-router-dom';
import { documents } from '../data/documents';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [typingText, setTypingText] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [loopNum, setLoopNum] = React.useState(0);
  
  const phrases = [
    "Aadhaar RecoverE",
    "PAN RecoverE",
    "License RecoverE",
    "AnyOther KagZat...."
  ];

  React.useEffect(() => {
    const i = loopNum % phrases.length;
    const fullText = phrases[i];

    const handleTyping = () => {
      setTypingText(current => {
        if (isDeleting) {
          return fullText.substring(0, current.length - 1);
        } else {
          return fullText.substring(0, current.length + 1);
        }
      });
    };

    let timer: NodeJS.Timeout;
    const typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && typingText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typingText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    } else {
      timer = setTimeout(handleTyping, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [typingText, isDeleting, loopNum]);

  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-slate-900 opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-100 tracking-tight mb-6"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block"
            >
              Lost a KagZat?
            </motion.span> <br className="hidden md:block" />
            <motion.span 
              initial={{ opacity: 0, backgroundPosition: "0% 50%" }}
              animate={{ opacity: 1, backgroundPosition: "100% 50%" }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-[length:200%_auto] animate-gradient"
            >
              Don't Panic. We Can Help.
            </motion.span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            A step-by-step guide to recovering your KagZat
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl mx-auto relative group"
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-16 py-4 border border-slate-700 rounded-2xl leading-5 bg-slate-800/50 backdrop-blur-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 shadow-lg shadow-indigo-500/10 text-slate-100 transition-all"
              placeholder={typingText}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
              <button 
                className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-100">Select a Document</h2>
          <span className="text-sm text-slate-400">{filteredDocuments.length} documents available</span>
        </div>
        
        {filteredDocuments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDocuments.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to={`/document/${doc.id}`} className="group block h-full">
                  <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 h-full shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 flex flex-col relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="bg-slate-800 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors relative z-10">
                      <doc.icon className="w-7 h-7 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-indigo-400 transition-colors relative z-10">
                      {doc.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow relative z-10">
                      {doc.description}
                    </p>
                    <div className="flex items-center text-indigo-400 font-medium text-sm mt-auto group-hover:translate-x-1 transition-transform relative z-10">
                      Start Recovery Process <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900 rounded-2xl border border-slate-800 border-dashed">
            <p className="text-slate-400 text-lg mb-6">No documents found matching "{searchTerm}"</p>
            
            <div className="max-w-md mx-auto bg-indigo-900/20 rounded-xl p-6 border border-indigo-500/20">
              <h3 className="text-lg font-semibold text-indigo-300 mb-2">Can't find what you're looking for?</h3>
              <p className="text-indigo-200/70 text-sm mb-4">
                Our AI can generate a custom recovery guide for <strong>"{searchTerm}"</strong> instantly.
              </p>
              <Link 
                to={`/generate/${encodeURIComponent(searchTerm)}`}
                className="inline-flex items-center justify-center w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors font-medium shadow-lg shadow-indigo-500/20"
              >
                Generate Guide for "{searchTerm}"
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <button 
              onClick={() => setSearchTerm('')}
              className="mt-8 text-slate-500 font-medium hover:text-slate-300 text-sm transition-colors"
            >
              Clear search
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
