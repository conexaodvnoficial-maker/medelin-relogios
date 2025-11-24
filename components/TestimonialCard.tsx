import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "./ui/Card";
import { TestimonialCardProps } from "../types";

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, onInteract }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
      className="h-full"
      onClick={onInteract}
    >
      <Card className="bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200 hover:border-blue-400 hover:shadow-2xl transition-all duration-300 h-full cursor-pointer">
        <CardContent className="p-6">
          <div className="flex mb-3">
            {[...Array(testimonial.stars)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ rotate: 0, scale: 1 }}
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </motion.div>
            ))}
          </div>
          <p className="text-gray-700 mb-4 italic font-medium">"{testimonial.text}"</p>
          <p className="text-sm font-bold text-blue-700">— {testimonial.author}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TestimonialCard;