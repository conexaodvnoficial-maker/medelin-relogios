import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { ArtistCardProps } from "../types";

const ArtistCard: React.FC<ArtistCardProps> = ({ artist, onInteract }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }} 
      className="snap-center relative"
      onClick={onInteract}
    >
      <Card className="bg-gradient-to-br from-white to-purple-50 border-2 border-purple-200 hover:border-purple-400 hover:shadow-2xl transition-all duration-300 min-w-[160px] overflow-hidden cursor-pointer group">
        <div className="absolute top-2 right-2 z-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
          </motion.div>
        </div>

        <div className="p-4">
          <div className="relative mb-3">
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden ring-4 ring-purple-200 group-hover:ring-purple-400 group-hover:ring-8 transition-all duration-300 relative">
              <img 
                src={artist.image} 
                alt={artist.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos/200/200?random=${artist.name.length}`;
                }}
              />
            </div>
          </div>
          <p className="text-center font-bold text-gray-900 text-sm mb-2">{artist.name}</p>
          <Badge className="mx-auto block w-fit bg-purple-100 text-purple-700 border-purple-200 text-xs">
            ⭐ VIP
          </Badge>
        </div>
      </Card>
    </motion.div>
  );
};

export default ArtistCard;