"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface FeaturedCardProps {
  title: string;
  description: string | ReactNode;
  icon: ReactNode;
  index?: number; // Optional: used for staggered entrance animations
}

const FeaturedCard = ({
  title,
  description,
  icon,
  index = 0,
}: FeaturedCardProps) => {
  return (
    <motion.div
      // Entrance animation: items slide up one by one
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      }}
      // Interaction animations
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white/5 px-5 py-3 xl:p-10 rounded-2xl xl:rounded-[2rem] border border-white/5 flex flex-col items-start space-y-3 lg:space-y-6 transition-all duration-300 hover:border-primary-400/30 hover:shadow-[0_0_30px_rgba(255,204,0,0.05)] group h-full">
      {/* ICON CONTAINER */}
      <div className="size-14 rounded-2xl bg-primary-400/10 flex items-center justify-center group-hover:bg-primary-400/20 transition-all duration-300">
        <div className="text-primary-400 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>

      {/* TEXT CONTENT */}
      <div className="space-y-3">
        <h3 className="text-white text-xl xl:text-2xl font-black tracking-wider">
          {title}
        </h3>
        <div className="text-zinc-500 text-sm xl:text-base leading-relaxed font-medium">
          {description}
        </div>
      </div>

      {/* VISUAL ACCENT (Subtle line that grows on hover) */}
      <div className="w-8 h-1 mary-400/20 rounded-full group-hover:w-16 group-hover:mary-400 transition-all duration-500" />
    </motion.div>
  );
};

export default FeaturedCard;
