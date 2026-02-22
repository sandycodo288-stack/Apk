
import { Layout } from '../components/Layout';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <Layout showBack={false} showMenu={false}>
      <div className="flex flex-col h-full min-h-[calc(100vh-64px)] p-6 relative overflow-hidden">
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2A900]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F2A900]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="flex-1 flex flex-col justify-center items-start z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block px-3 py-1 rounded-full border border-[#F2A900]/30 bg-[#F2A900]/10 text-[#F2A900] text-xs font-mono tracking-wider mb-4">
              MÉTODO DE 3 MINUTOS
            </span>
            <h1 className="font-serif text-5xl leading-[0.9] text-white mb-2">
              Apaga la<br />
              <span className="text-[#F2A900] italic">Ansiedad</span>
            </h1>
            <p className="text-white/60 text-lg mt-4 max-w-xs leading-relaxed">
              Un protocolo breve. Guiado. Diseñado para que tu cuerpo baje primero y tu mente lo siga después.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="w-full space-y-4"
          >
            <div className="flex items-center gap-4 text-white/40 text-sm font-mono">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-[#F2A900]" />
                <span>SIN TEORÍA</span>
              </div>
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <div>100% PRÁCTICO</div>
            </div>
          </motion.div>
        </div>

        <motion.button
          onClick={() => navigate('/intro')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#F2A900] text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 mt-auto shadow-lg shadow-[#F2A900]/20"
        >
          <span>COMENZAR AHORA</span>
          <ArrowRight size={20} />
        </motion.button>
      </div>
    </Layout>
  );
}
