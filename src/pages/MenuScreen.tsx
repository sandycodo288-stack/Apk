
import { Layout } from '../components/Layout';
import { ebookContent } from '../data/ebook';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Lock, Activity, Eye, Anchor } from 'lucide-react';

const icons = {
  'module-1': Activity,
  'module-2': Lock,
  'module-3': Eye,
  'module-4': Anchor,
};

export default function MenuScreen() {
  return (
    <Layout title="Índice" showBack={true} showMenu={false}>
      <div className="p-6 space-y-6 pb-20">
        <div className="space-y-2">
          <h2 className="text-2xl font-serif text-white">Contenido</h2>
          <p className="text-white/50 text-sm">Selecciona un módulo para comenzar.</p>
        </div>

        <div className="grid gap-4">
          {ebookContent.filter(s => s.type === 'module').map((section, index) => {
            const Icon = icons[section.id as keyof typeof icons] || BookOpen;
            
            return (
              <Link key={section.id} to={`/read/${section.id}`}>
                <motion.div
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4 group transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-[#F2A900]/10 flex items-center justify-center text-[#F2A900] group-hover:bg-[#F2A900] group-hover:text-black transition-colors">
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-white/40 font-mono mb-1">MÓDULO 0{index + 1}</div>
                    <h3 className="text-white font-medium leading-tight">{section.title.replace(/✅|⏱️|👁️|🔒/g, '').trim()}</h3>
                  </div>
                  <div className="text-white/20">
                    <ArrowRightIcon />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 text-center space-y-4">
           <h3 className="font-serif text-[#F2A900] text-xl">¿Necesitas ayuda extra?</h3>
           <p className="text-white/60 text-sm">Usa el Asistente IA para generar visualizaciones o resolver dudas sobre el método.</p>
           <Link to="/ai-assistant" className="inline-block px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-medium transition-colors">
             Abrir Asistente IA
           </Link>
        </div>
      </div>
    </Layout>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
