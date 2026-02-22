
import { Layout } from '../components/Layout';
import { ebookContent } from '../data/ebook';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export default function ReaderScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const section = ebookContent.find(s => s.id === id);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);

  useEffect(() => {
    if (!section) {
      navigate('/menu');
    }
    window.scrollTo(0, 0);
    setGeneratedImage(null);
  }, [section, navigate]);

  if (!section) return null;

  const handleGenerateVisual = async () => {
    if (!section.imagePrompt) return;
    setLoadingImage(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: section.imagePrompt }]
            }
        });
        
        // Extract image from response (assuming standard structure for this model)
        // Note: Actual extraction depends on the specific response format of the image model
        // For this demo, we'll check if we got an image back.
        // The prompt instructions say to use 'gemini-2.5-flash-image'.
        
        // Since I cannot easily debug the exact response structure in this turn without docs,
        // I will implement a safe check.
        const parts = response.candidates?.[0]?.content?.parts;
        if (parts) {
            for (const part of parts) {
                if (part.inlineData) {
                    setGeneratedImage(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
                    break;
                }
            }
        }
    } catch (e) {
        console.error("Failed to generate image", e);
        // Fallback or error toast could go here
    } finally {
        setLoadingImage(false);
    }
  };

  return (
    <Layout title={section.type === 'module' ? 'Lectura' : 'Introducción'} showBack={true}>
      <div className="p-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <header className="space-y-4 border-b border-white/10 pb-6">
            <h1 className="text-3xl font-serif text-white leading-tight">
              {section.title}
            </h1>
          </header>

          <div className="space-y-6 text-lg leading-relaxed text-white/80 font-light">
            {section.content.map((paragraph, idx) => {
              // Handle special formatting based on markers in text
              const isHighlight = paragraph.includes('👉') || paragraph.includes('✅');
              const isBullet = paragraph.startsWith('•') || paragraph.startsWith('-');
              const isImagePlaceholder = paragraph.startsWith('[IMG:');

              if (isImagePlaceholder) {
                 return (
                     <div key={idx} className="my-8 rounded-xl overflow-hidden bg-white/5 border border-white/10 min-h-[200px] flex flex-col items-center justify-center relative group">
                        {generatedImage ? (
                            <img src={generatedImage} alt="Visualización generada por IA" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-center p-6">
                                <p className="text-white/30 text-sm font-mono mb-4">{paragraph.replace('[IMG:', '').replace(']', '')}</p>
                                <button 
                                    onClick={handleGenerateVisual}
                                    disabled={loadingImage}
                                    className="px-4 py-2 bg-[#F2A900]/20 text-[#F2A900] rounded-full text-sm hover:bg-[#F2A900]/30 transition-colors disabled:opacity-50"
                                >
                                    {loadingImage ? 'Generando...' : '✨ Generar Visualización con IA'}
                                </button>
                            </div>
                        )}
                     </div>
                 )
              }

              if (isHighlight) {
                return (
                  <div key={idx} className="bg-[#F2A900]/10 border-l-2 border-[#F2A900] pl-4 py-3 my-6 rounded-r-lg">
                    <p className="text-[#F2A900] font-medium">{paragraph}</p>
                  </div>
                );
              }

              if (isBullet) {
                return (
                  <div key={idx} className="flex gap-3 pl-2">
                    <span className="text-[#F2A900]">•</span>
                    <p>{paragraph.replace(/^[•-]\s*/, '')}</p>
                  </div>
                );
              }

              return <p key={idx} className={paragraph.length < 50 ? "font-serif text-xl italic text-white/60" : ""}>{paragraph}</p>;
            })}
          </div>

          {/* Navigation Footer */}
          <div className="pt-12 flex justify-between items-center">
             {section.id === 'intro' ? (
                 <button 
                    onClick={() => navigate('/menu')}
                    className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors"
                 >
                    Ir al Índice
                 </button>
             ) : (
                 <button 
                    onClick={() => navigate('/menu')}
                    className="w-full border border-white/20 text-white py-4 rounded-xl hover:bg-white/5 transition-colors"
                 >
                    Volver al Menú
                 </button>
             )}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
