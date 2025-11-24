import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Star, Crown, Shield, Truck, Sparkles, Zap, Gift, Trophy, Award, Settings } from "lucide-react";
import { Button } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { Badge } from "./components/ui/Badge";
import ProductCard from "./components/ProductCard";
import TestimonialCard from "./components/TestimonialCard";
import ArtistCard from "./components/ArtistCard";
import Navbar from "./components/Navbar";
import RewardsModal from "./components/RewardsModal";
import ProductSpotlight from "./components/ProductSpotlight";
import AdminPanel from "./components/AdminPanel";
import { Product, Testimonial, Artist } from "./types";

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "Casio Retro",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/0bf290b8a_WhatsAppImage2025-10-30at175258.jpg",
    description: "Elegância atemporal em cada detalhe"
  },
  {
    id: 2,
    name: "G-Shock Digital",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/a171b8855_WhatsAppImage2025-10-30at175259.jpg",
    description: "Sofisticação que impressiona"
  },
  {
    id: 3,
    name: "Invicta Yakuza",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/2cec5eb8a_WhatsAppImage2025-10-30at1752591.jpg",
    description: "O símbolo do sucesso"
  },
  {
    id: 4,
    name: "G-Shock Steel",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/dbacdb594_WhatsAppImage2025-10-30at1752592.jpg",
    description: "Estilo urbano refinado"
  }
];

const defaultArtists: Artist[] = [
  { id: 1, name: "Joãozinho VT", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/b809f2982_WhatsAppImage2025-10-30at180039.jpeg" },
  { id: 2, name: "Dj RD", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/0e4a50f1e_WhatsAppImage2025-10-30at1800381.jpeg" },
  { id: 3, name: "Mc Jk", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/e701a4482_WhatsAppImage2025-10-30at180038.jpeg" },
  { id: 4, name: "DJ Mesquita", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/7c7fa496b_WhatsAppImage2025-10-30at1800382.jpeg" },
  { id: 5, name: "Mc Tuto", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/1d07ebf17_WhatsAppImage2025-10-30at1800391.jpeg" },
  { id: 6, name: "Vine7", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/987acb330_WhatsAppImage2025-10-30at1800384.jpeg" },
  { id: 7, name: "Dj Britis", image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cdd194e55e1e5bf83bec/ee5b8e711_WhatsAppImage2025-10-30at1800383.jpeg" }
];

const App: React.FC = () => {
  const whatsappNumber = "5527999592488";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const [showConfetti, setShowConfetti] = useState(false);
  const [points, setPoints] = useState(0);
  const [isRewardsOpen, setIsRewardsOpen] = useState(false);
  
  // Admin & Products/Artists State
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('medellin_products');
      if (saved) return JSON.parse(saved);
    }
    return defaultProducts;
  });

  const [artists, setArtists] = useState<Artist[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('medellin_artists');
      if (saved) return JSON.parse(saved);
    }
    return defaultArtists;
  });

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('medellin_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('medellin_artists', JSON.stringify(artists));
  }, [artists]);

  const handleResetProducts = () => {
    if(confirm("Deseja voltar para os produtos e artistas originais?")) {
      setProducts(defaultProducts);
      setArtists(defaultArtists);
    }
  };

  const testimonials: Testimonial[] = [
    { stars: 5, text: "Chegou rápido e com qualidade absurda. Já quero outro modelo!", author: "Carlos M." },
    { stars: 5, text: "O relógio é simplesmente perfeito, acabamento de luxo 🔥", author: "Rafael S." },
    { stars: 5, text: "Comprei pela segunda vez, atendimento impecável!", author: "Bruno L." },
    { stars: 5, text: "Superou todas as expectativas. Vale cada centavo!", author: "Lucas P." },
    { stars: 5, text: "Recebi vários elogios. Qualidade premium!", author: "Pedro H." },
    { stars: 5, text: "Melhor investimento que fiz. Recomendo!", author: "Thiago R." }
  ];

  const handleInteraction = useCallback((pointsToAdd: number) => {
    setPoints(prev => prev + pointsToAdd);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1000);
  }, []);

  const ParticleEffect = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-amber-400 rounded-full"
          initial={{ 
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
            y: -20,
            opacity: 0.6
          }}
          animate={{ 
            y: typeof window !== 'undefined' ? window.innerHeight + 20 : 1000,
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            opacity: 0
          }}
          transition={{ 
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen relative font-sans bg-[#ececec] overflow-x-hidden">
      <Navbar whatsappLink={whatsappLink} />
      <ParticleEffect />
      <RewardsModal isOpen={isRewardsOpen} onClose={() => setIsRewardsOpen(false)} points={points} />
      
      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        products={products} 
        setProducts={setProducts}
        artists={artists}
        setArtists={setArtists}
        onReset={handleResetProducts}
      />

      <motion.button 
        onClick={() => setIsRewardsOpen(true)}
        className="fixed top-24 right-4 z-40 bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-full shadow-2xl border border-yellow-400/30 backdrop-blur-sm cursor-pointer hover:scale-105 active:scale-95 transition-transform"
        initial={{ scale: 0, x: 100 }}
        animate={{ scale: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
      >
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 md:w-5 md:h-5 fill-yellow-200 text-yellow-100" />
          <span className="font-bold text-sm md:text-lg drop-shadow-md">{points} pts</span>
          <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-yellow-200 animate-pulse" />
        </div>
      </motion.button>

      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-[60]">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                initial={{ 
                  x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, 
                  y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
                  scale: 0
                }}
                animate={{ 
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
                  scale: 1,
                  rotate: Math.random() * 360
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <motion.section 
        id="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden min-h-screen flex flex-col justify-center pt-24 md:pt-20 pb-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(196,155,43,0.15),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8 md:mb-12"
          >
            <motion.div 
              className="flex justify-center mb-6 md:mb-8"
              whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6903c95d0740045b5e75a1f4/724c6f9fe_WhatsAppImage2025-10-30at173041.jpg"
                alt="Medellín Relógios"
                className="h-28 w-28 md:h-48 md:w-48 object-contain drop-shadow-2xl rounded-full"
                style={{ 
                  filter: 'drop-shadow(0 0 30px rgba(196,155,43,0.6)) brightness(1.1) contrast(1.2)',
                  mixBlendMode: 'multiply'
                }}
              />
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-gray-900 mb-6 tracking-tighter"
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(196,155,43,0.0)',
                  '0 0 30px rgba(196,155,43,0.3)',
                  '0 0 20px rgba(196,155,43,0.0)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Quem entende de estilo,<br />
              <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent bg-300% animate-gradient">
                usa Medellín
              </span>
            </motion.h1>
            
            <p className="text-lg md:text-2xl text-gray-600 mb-8 md:mb-10 max-w-2xl mx-auto font-light leading-relaxed px-4">
              Mais que tempo. <strong className="font-semibold text-gray-900">Presença, atitude e respeito.</strong> 🔥
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleInteraction(50)}
                className="w-full sm:w-auto"
              >
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white px-8 md:px-10 py-6 md:py-8 text-lg md:text-xl font-bold shadow-xl hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 relative overflow-hidden group rounded-2xl"
                  onClick={() => window.open(whatsappLink, '_blank')}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ opacity: 0.3 }}
                  />
                  <div className="flex items-center justify-center gap-3 relative z-10">
                    <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
                    <span>Garantir o meu agora</span>
                    <Zap className="w-4 h-4 md:w-5 md:h-5 fill-yellow-200 text-yellow-200" />
                  </div>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full sm:w-auto"
              >
                <Button 
                   size="lg"
                   variant="outline"
                   className="w-full sm:w-auto px-8 md:px-10 py-6 md:py-8 text-lg bg-white/50 backdrop-blur-sm border-2 border-gray-300 text-gray-700 hover:bg-white rounded-2xl"
                   onClick={() => {
                     const el = document.getElementById('collection');
                     el?.scrollIntoView({ behavior: 'smooth' });
                   }}
                >
                  Ver Catálogo
                </Button>
              </motion.div>
            </div>

            <motion.div 
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Badge className="bg-red-500 border-red-600 text-white px-3 py-1 md:px-4 md:py-1.5 text-xs md:text-sm font-bold animate-pulse shadow-lg shadow-red-500/20">
                🔥 OFERTA LIMITADA
              </Badge>
              <Badge className="bg-green-600 border-green-700 text-white px-3 py-1 md:px-4 md:py-1.5 text-xs md:text-sm font-bold shadow-lg shadow-green-600/20">
                ✨ ENTREGA RÁPIDA
              </Badge>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-10 md:mt-16"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              onClick={() => handleInteraction(10)}
            >
              <Card className="p-6 bg-gradient-to-br from-white to-amber-50/50 backdrop-blur border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <Shield className="w-10 h-10 md:w-12 md:h-12 text-amber-600 mb-4 mx-auto drop-shadow-md" />
                </motion.div>
                <h3 className="font-bold text-center mb-2 text-lg md:text-xl text-gray-800">Garantia Nacional</h3>
                <p className="text-sm text-gray-600 text-center">6 meses de proteção total contra defeitos.</p>
                <Badge className="mt-4 mx-auto block w-fit bg-amber-100 text-amber-700 border-amber-200 font-bold">+10 pts</Badge>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              onClick={() => handleInteraction(10)}
            >
              <Card className="p-6 bg-gradient-to-br from-white to-blue-50/50 backdrop-blur border-2 border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                <motion.div
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Truck className="w-10 h-10 md:w-12 md:h-12 text-blue-600 mb-4 mx-auto drop-shadow-md" />
                </motion.div>
                <h3 className="font-bold text-center mb-2 text-lg md:text-xl text-gray-800">Entrega Rápida</h3>
                <p className="text-sm text-gray-600 text-center">Enviamos para todo o Brasil com rastreio.</p>
                <Badge className="mt-4 mx-auto block w-fit bg-blue-100 text-blue-700 border-blue-200 font-bold">+10 pts</Badge>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              onClick={() => handleInteraction(10)}
            >
              <Card className="p-6 bg-gradient-to-br from-white to-purple-50/50 backdrop-blur border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Crown className="w-10 h-10 md:w-12 md:h-12 text-purple-600 mb-4 mx-auto drop-shadow-md" />
                </motion.div>
                <h3 className="font-bold text-center mb-2 text-lg md:text-xl text-gray-800">Qualidade Premium</h3>
                <p className="text-sm text-gray-600 text-center">Acabamento luxuoso e materiais de primeira.</p>
                <Badge className="mt-4 mx-auto block w-fit bg-purple-100 text-purple-700 border-purple-200 font-bold">+10 pts</Badge>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Spotlight Section - NEW */}
      <ProductSpotlight onInteract={() => handleInteraction(30)} whatsappLink={whatsappLink} />

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block mb-6"
            >
              <Badge className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-4 py-1.5 text-base border-none shadow-md">
                <Award className="w-4 h-4 mr-2 inline" />
                Nossa História
              </Badge>
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 md:mb-8 text-gray-900 tracking-tight">
              Quem somos
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed px-2">
              A <strong className="text-amber-600">Medellín Relógios</strong> é uma marca brasileira que redefine o conceito de estilo e confiança. 
              Há anos no mercado, já enviamos relógios para todos os estados do Brasil e conquistamos 
              clientes em cada canto do país. Nossa missão é entregar mais que tempo — é entregar 
              <span className="font-semibold text-gray-900 bg-amber-100 px-2 py-0.5 rounded ml-1">presença, atitude e respeito</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artists Section */}
      <section id="artists" className="py-16 md:py-24 relative bg-[#ececec] overflow-hidden">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16 px-4"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-1.5 text-base border-none shadow-lg shadow-purple-500/20">
                <Sparkles className="w-4 h-4 mr-2 inline" />
                VIPs & Parceiros
              </Badge>
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 tracking-tight">
              Reconhecimento Nacional
            </h2>
            <p className="text-xl text-gray-600">Artistas que confiam na Medellín 🎤</p>
          </motion.div>

          {/* Horizontal Scroll Container - Optimized for Mobile */}
          <div className="flex gap-4 md:gap-6 overflow-x-auto pb-8 pt-4 snap-x snap-mandatory scrollbar-hide px-6 md:mx-0 md:px-0 md:grid md:grid-cols-4 lg:grid-cols-7 md:overflow-visible justify-items-center">
            {artists.map((artist, index) => (
              <div key={index} className="snap-center shrink-0 first:pl-2 last:pr-2">
                <ArtistCard 
                  artist={artist} 
                  onInteract={() => handleInteraction(5)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-16 md:py-24 relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1.5 text-base border-none shadow-lg shadow-green-500/20">
                <Gift className="w-4 h-4 mr-2 inline" />
                Coleção Premium
              </Badge>
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 tracking-tight">
              Modelos em Destaque
            </h2>
            <p className="text-xl text-gray-600">Escolha o estilo que define você ⌚</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard 
                  product={product} 
                  whatsappLink={whatsappLink} 
                  onInteract={() => handleInteraction(20)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 relative bg-[#ececec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <div className="flex justify-center mb-4 gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, delay: i * 0.2, repeat: Infinity }}
                >
                  <Star className="w-6 h-6 md:w-8 md:h-8 fill-amber-400 text-amber-400 drop-shadow-sm" />
                </motion.div>
              ))}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 tracking-tight">
              O que dizem nossos clientes
            </h2>
            <p className="text-xl text-gray-600">Milhares de clientes satisfeitos em todo Brasil 🌟</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TestimonialCard 
                  testimonial={testimonial} 
                  onInteract={() => handleInteraction(5)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 border-4 border-white/10 rounded-full"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 500),
                scale: 0.5
              }}
              animate={{
                y: [null, Math.random() * -100],
                rotate: 360,
                scale: [0.5, 1, 0.5],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-4xl md:text-6xl font-black mb-6 text-white drop-shadow-lg"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              O tempo está a seu favor ⏰
            </motion.h2>
            <p className="text-2xl md:text-3xl text-amber-50 mb-12 font-light">
              Seja Medellín. Presença que impressiona. 👑
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleInteraction(100)}
              className="inline-block w-full sm:w-auto"
            >
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-white text-amber-700 hover:bg-gray-50 px-10 py-8 text-xl font-bold shadow-2xl shadow-black/20 relative overflow-hidden group rounded-2xl"
                onClick={() => window.open(whatsappLink, '_blank')}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-100 to-yellow-100"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{ opacity: 0.5 }}
                />
                <div className="flex items-center justify-center gap-3 relative z-10">
                  <MessageCircle className="w-6 h-6" />
                  <span>Falar com o time Medellín</span>
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-300 py-12 relative overflow-hidden border-t border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-950 to-gray-950 opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div 
            className="mb-8 inline-block"
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
          >
             <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6903c95d0740045b5e75a1f4/724c6f9fe_WhatsAppImage2025-10-30at173041.jpg"
                alt="Medellín Relógios"
                className="h-24 w-24 object-cover rounded-full mx-auto opacity-80 border-2 border-gray-700"
                style={{ 
                  filter: 'grayscale(100%) contrast(1.2)',
                }}
              />
          </motion.div>
          <p className="text-xl font-semibold mb-3 text-white">@medellinrelogios</p>
          <p className="text-gray-500 text-lg">Medellín Relógios — presença que impressiona. ✨</p>
          <p className="text-gray-600 text-sm mt-8">&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
          
          <button 
            onClick={() => setIsAdminOpen(true)}
            className="mt-8 py-4 px-6 text-gray-600 hover:text-white text-xs flex items-center justify-center gap-2 mx-auto transition-colors rounded-full hover:bg-white/5"
          >
            <Settings className="w-4 h-4" />
            Acesso do Dono
          </button>
        </div>
      </footer>

      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 md:right-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-full p-4 md:p-5 shadow-2xl flex items-center gap-3 z-50 transition-all duration-300 border-2 border-white/20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
        whileTap={{ scale: 0.9 }}
        onClick={() => handleInteraction(50)}
      >
        <MessageCircle className="w-6 h-6 md:w-7 md:h-7 fill-white/20" />
        <motion.span 
          className="hidden md:inline font-bold text-lg"
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          WhatsApp
        </motion.span>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-ping" />
      </motion.a>
    </div>
  );
}

export default App;