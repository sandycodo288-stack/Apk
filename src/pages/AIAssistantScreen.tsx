
import { Layout } from '../components/Layout';
import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Sparkles, User, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AIAssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hola. Soy tu asistente de calma. Puedo ayudarte a entender los protocolos, generar visualizaciones o simplemente acompañarte. ¿Qué necesitas ahora?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      // Context about the ebook content
      const systemContext = `
        Actúa como un experto en gestión de ansiedad basado en el libro "Apaga la Ansiedad en 3 Minutos".
        Tus respuestas deben ser breves, calmadas y directas.
        No des consejos médicos, solo guías basadas en técnicas de respiración, anclaje y protocolos de emergencia descritos en el libro.
        El libro incluye: Interruptor Nervioso Inmediato, Protocolo de Emergencia Emocional, Guía Visual Calmante, Anclaje de Paz Reutilizable.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-flash-lite-latest', // Fast model for chat
        contents: [
            { role: 'user', parts: [{ text: systemContext + "\n\nUsuario: " + userMsg }] }
        ]
      });

      const text = response.text || "Lo siento, no pude procesar eso. Intenta de nuevo.";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Hubo un error de conexión. Por favor verifica tu red." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Asistente IA" showBack={true}>
      <div className="flex flex-col h-[calc(100vh-64px)]">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-white/10' : 'bg-[#F2A900]/20 text-[#F2A900]'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-3 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-white text-black rounded-tr-none' 
                  : 'bg-white/5 text-white/90 rounded-tl-none border border-white/10'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex gap-3">
               <div className="w-8 h-8 rounded-full bg-[#F2A900]/20 text-[#F2A900] flex items-center justify-center shrink-0">
                 <Sparkles size={16} className="animate-pulse" />
               </div>
               <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/10">
                 <div className="flex gap-1">
                   <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                   <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                   <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                 </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-[#0a0a0a] border-t border-white/10">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribe aquí..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-white placeholder:text-white/30 focus:outline-none focus:border-[#F2A900]/50 transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="absolute right-2 p-2 bg-[#F2A900] text-black rounded-full disabled:opacity-50 disabled:bg-white/10 disabled:text-white/20 hover:scale-105 transition-all"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
