import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({
  title,
  subtitle,
  centered = true,
  light = false,
  badge,
  className = ''
}) => {
  const containerClass = `${centered ? 'text-center items-center' : 'text-left items-start'} flex flex-col max-w-3xl ${centered ? 'mx-auto' : ''} mb-12 md:mb-16 ${className}`;
  
  return (
    <motion.div 
      className={containerClass}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {badge && (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${
          light 
            ? 'bg-white/10 text-secondary border border-white/20' 
            : 'bg-primary/5 text-primary border border-primary/10'
        }`}>
          {badge}
        </span>
      )}
      
      <h2 className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 ${
        light ? 'text-white' : 'text-primary'
      }`}>
        {title}
      </h2>
      
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${
          light ? 'text-gray-300' : 'text-muted'
        }`}>
          {subtitle}
        </p>
      )}
      
      <div className={`h-1 w-16 rounded-full mt-6 ${
        light ? 'bg-secondary' : 'bg-primary'
      }`} />
    </motion.div>
  );
};

export default SectionTitle;
