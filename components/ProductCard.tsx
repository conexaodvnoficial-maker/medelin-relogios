import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { ProductCardProps } from "../types";

const ProductCard: React.FC<ProductCardProps> = ({ product, whatsappLink, onInteract }) => {
  const productWhatsappLink = `${whatsappLink}?text=${encodeURIComponent(`Olá, quero garantir meu relógio Medellín - ${product.name}`)}`;

  const handleBuyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onInteract();
    window.open(productWhatsappLink, '_blank');
  };

  return (
    <motion.div
      whileHover={{ y: -12, rotate: [0, -1, 1, 0] }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full bg-gradient-to-br from-white to-amber-50 hover:shadow-2xl transition-all duration-300 border-2 border-amber-200 hover:border-amber-400 group relative">
        <motion.div 
          className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="relative overflow-hidden aspect-square">
          <Badge className="absolute top-3 left-3 z-10 bg-red-500 border-red-500 text-white animate-pulse shadow-lg">
            🔥 DESTAQUE
          </Badge>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://picsum.photos/400/400?random=${product.id}`;
            }}
          />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        </div>
        
        <CardContent className="p-6">
          <h3 className="font-bold text-xl mb-2 text-gray-900 group-hover:text-amber-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-6 min-h-[40px]">{product.description}</p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full"
          >
            <Button 
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group/btn"
              onClick={handleBuyClick}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white to-yellow-200"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
                style={{ opacity: 0.3 }}
              />
              <ShoppingBag className="w-4 h-4 mr-2 relative z-10" />
              <span className="relative z-10">Comprar agora</span>
              <Zap className="w-4 h-4 ml-2 relative z-10" />
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProductCard;