import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'te' | 'kn' | 'ml' | 'bn' | 'mr' | 'gu';

export const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  // Simple translation dictionary for UI elements
  const translations: Record<string, Record<Language, string>> = {
    'search_placeholder': {
      en: 'Search for a lost document (e.g., Aadhaar, PAN)...',
      hi: 'खोए हुए दस्तावेज़ की खोज करें (जैसे आधार, पैन)...',
      ta: 'தொலைந்த ஆவணத்தைத் தேடுங்கள் (எ.கா., ஆதார், பான்)...',
      te: 'కోల్పోయిన పత్రాన్ని శోధించండి (ఉదా. ఆధార్, పాన్)...',
      kn: 'ಕಳೆದುಹೋದ ದಾಖಲೆಯನ್ನು ಹುಡುಕಿ (ಉದಾ. ಆಧಾರ್, ಪ್ಯಾನ್)...',
      ml: 'നഷ്ടപ്പെട്ട രേഖ തിരയുക (ഉദാഹരണത്തിന് ആധാർ, പാൻ)...',
      bn: 'হারানো নথির সন্ধান করুন (যেমন আধার, প্যান)...',
      mr: 'हरवलेला दस्तऐवज शोधा (उदा. आधार, पॅन)...',
      gu: 'ખોવાયેલ દસ્તાવેજ શોધો (જેમ કે આધાર, પાન)...',
    },
    'popular_documents': {
      en: 'Popular Documents',
      hi: 'लोकप्रिय दस्तावेज़',
      ta: 'பிரபலமான ஆவணங்கள்',
      te: 'ప్రసిద్ధ పత్రాలు',
      kn: 'ಜನಪ್ರಿಯ ದಾಖಲೆಗಳು',
      ml: 'ജനപ്രിയ രേഖകൾ',
      bn: 'জনপ্রিয় নথি',
      mr: 'लोकप्रिय दस्तऐवज',
      gu: 'લોકપ્રિય દસ્તાવેજો',
    },
    'view_guide': {
      en: 'View Recovery Guide',
      hi: 'रिकवरी गाइड देखें',
      ta: 'மீட்பு வழிகாட்டியைப் பார்க்கவும்',
      te: 'రికవరీ గైడ్‌ను వీక్షించండి',
      kn: 'ಚೇತರಿಕೆ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ವೀಕ್ಷಿಸಿ',
      ml: 'റിക്കവറി ഗൈഡ് കാണുക',
      bn: 'রিকভারি গাইড দেখুন',
      mr: 'रिकव्हरी मार्गदर्शक पहा',
      gu: 'પુનઃપ્રાપ્તિ માર્ગદર્શિકા જુઓ',
    },
    'need_help': {
      en: 'Need Help?',
      hi: 'મદદ જોઈએ છે?',
      ta: 'உதவி தேவையா?',
      te: 'సహాయం కావాలా?',
      kn: 'ಸಹಾಯ ಬೇಕೇ?',
      ml: 'സഹായം ആവശ്യമുണ്ടോ?',
      bn: 'সাহায্য প্রয়োজন?',
      mr: 'मदत हवी आहे?',
      gu: 'મદદ જોઈએ છે?',
    },
    // Add more UI strings as needed
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || translations[key]?.['en'] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
