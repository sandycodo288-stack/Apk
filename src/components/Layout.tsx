
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Menu as MenuIcon, Sparkles } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  showMenu?: boolean;
}

export function Layout({ children, title, showBack = false, showMenu = true }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] font-sans selection:bg-[#F2A900] selection:text-black overflow-x-hidden">
      <div className="max-w-md mx-auto min-h-screen relative shadow-2xl shadow-black/50 bg-[#0a0a0a] border-x border-white/5 flex flex-col">
        
        {/* Header */}
        <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 px-4 py-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            {showBack && (
              <button 
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-[#F2A900]"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            {title && (
              <h1 className="font-serif italic text-lg text-white/90 truncate max-w-[200px]">
                {title}
              </h1>
            )}
          </div>
          
          <div className="flex items-center gap-2">
             {/* Gemini AI Assistant Trigger */}
             <Link to="/ai-assistant" className="p-2 hover:bg-white/5 rounded-full transition-colors text-[#F2A900]">
                <Sparkles size={20} />
             </Link>
             
             {showMenu && location.pathname !== '/menu' && (
              <Link to="/menu" className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/70">
                <MenuIcon size={20} />
              </Link>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation / Progress (Optional) */}
        {/* <div className="h-1 bg-white/5 w-full">
           <div className="h-full bg-[#F2A900] w-1/3" />
        </div> */}
      </div>
    </div>
  );
}
