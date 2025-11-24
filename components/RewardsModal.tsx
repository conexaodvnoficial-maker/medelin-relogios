
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, X, Lock, Unlock, Gift } from "lucide-react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  points: number;
}

const RewardsModal: React.FC<RewardsModalProps> = ({ isOpen, onClose, points }) => {
  const tiers = [
    { points: 100, reward: "Status Bronze", icon: "🥉", unlocked: points >= 100 },
    { points: 300, reward: "Frete Grátis", icon: "🚚", unlocked: points >= 300 },
    { points: 500, reward: "5% de Desconto", icon: "🏷️", unlocked: points >= 500 },
    { points: 1000, reward: "Brinde Exclusivo", icon: "🎁", unlocked: points >= 1000 },
  ];

  const nextTier = tiers.find((t) => !t.unlocked) || tiers[tiers.length - 1];
  const progress = Math.min(100, (points / nextTier.points) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-amber-500 to-yellow-500 p-6 text-white text-center relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <Trophy className="w-12 h-12 mx-auto mb-2 text-yellow-100" />
              <h2 className="text-2xl font-bold">Suas Recompensas</h2>
              <p className="text-yellow-100">Você tem {points} pontos</p>
            </div>

            <div className="p-6 space-y-6">
              {/* Progress Bar */}
              {!tiers.every((t) => t.unlocked) && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-gray-600">
                    <span>Progresso atual</span>
                    <span>{points} / {nextTier.points}</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-amber-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <p className="text-xs text-center text-gray-500">
                    Faltam {nextTier.points - points} pontos para desbloquear: <span className="font-bold text-amber-600">{nextTier.reward}</span>
                  </p>
                </div>
              )}

              {/* Tiers List */}
              <div className="space-y-3">
                {tiers.map((tier, index) => (
                  <div
                    key={index}
                    className={`flex items-center p-3 rounded-lg border ${
                      tier.unlocked
                        ? "bg-amber-50 border-amber-200"
                        : "bg-gray-50 border-gray-100 opacity-70"
                    }`}
                  >
                    <div className="text-2xl mr-3">{tier.icon}</div>
                    <div className="flex-1">
                      <h4 className={`font-bold text-sm ${tier.unlocked ? "text-gray-900" : "text-gray-500"}`}>
                        {tier.reward}
                      </h4>
                      <p className="text-xs text-gray-500">{tier.points} pts</p>
                    </div>
                    <div>
                      {tier.unlocked ? (
                        <Unlock className="w-5 h-5 text-green-500" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-gray-900 hover:bg-gray-800" onClick={onClose}>
                Continuar Explorando
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RewardsModal;
