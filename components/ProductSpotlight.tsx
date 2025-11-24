import React from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface ProductSpotlightProps {
  onInteract: () => void;
  whatsappLink: string;
}

const ProductSpotlight: React.FC<ProductSpotlightProps> = ({ onInteract, whatsappLink }) => {
  const features = [
    "Movimento Automático Japonês",
    "Vidro de Safira Anti-risco",
    "Resistência à Água 100m",
    "Garantia Vitalícia no Maquinário"
  ];

  return (
    <section className="py-16 md:py-32 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-50/50 -skew-x-12 translate-x-20 z-0 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Lançamento Exclusivo
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Invicta Yakuza <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-500">
                Gold Edition
              </span>
            </h2>
            
            <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Não é apenas um relógio, é uma joia. O design inspirado na arte oriental encontra a precisão suíça. 
              Disponível em quantidade extremamente limitada para clientes seletos.
            </p>

            <ul className="space-y-4 mb-10 text-left max-w-md mx-auto lg:mx-0">
              {features.map((feature, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-gray-700 font-medium text-sm md:text-base"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 w-full sm:w-auto"
                onClick={() => {
                  onInteract();
                  window.open(`${whatsappLink}?text=Quero saber mais sobre o Yakuza Gold`, '_blank');
                }}
              >
                Ver Detalhes
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-gray-200 hover:border-amber-500 hover:bg-amber-50 text-gray-900 w-full sm:w-auto"
                onClick={() => {
                    const catalog = document.getElementById('collection');
                    catalog?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Ver Coleção
              </Button>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative z-10 px-4">
              <motion.img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/2cec5eb8a_WhatsAppImage2025-10-30at1752591.jpg"
                alt="Invicta Yakuza Special Edition"
                className="w-full max-w-md mx-auto drop-shadow-2xl rounded-3xl transform transition-transform hover:scale-105 duration-500 cursor-pointer"
                style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.2))" }}
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                onClick={onInteract}
              />
              
              {/* Floating Badges */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 hidden sm:block"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <p className="text-xs text-gray-500 uppercase font-bold">Melhor Avaliado</p>
                <div className="flex text-amber-400 mt-1">★★★★★</div>
              </motion.div>
            </div>
            
            {/* Decorative background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-amber-200/30 to-yellow-500/10 rounded-full blur-3xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProductSpotlight;