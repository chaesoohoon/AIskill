import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDES } from './constants';
import { SlideContent, SlideLayout } from './types';

// --- Sub-components for different Layouts ---

const TitleSlide: React.FC<{ slide: SlideContent }> = ({ slide }) => (
  <div className="h-full w-full flex flex-col justify-center relative p-12 md:p-24">
    {slide.imagePlaceholder && (
      <div className="absolute top-0 right-0 w-1/3 h-full overflow-hidden opacity-20 md:opacity-100">
         <img src={slide.imagePlaceholder} className="object-cover w-full h-full grayscale mix-blend-multiply" alt="decorative" />
      </div>
    )}
    <div className="z-10 relative max-w-5xl">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-sm md:text-lg tracking-[0.3em] uppercase mb-8 font-bold text-blue-600"
      >
        {slide.subtitle}
      </motion.p>
      <motion.h1 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-6xl md:text-9xl font-display font-extrabold leading-[0.9] uppercase whitespace-pre-wrap tracking-tight"
      >
        {slide.title}
      </motion.h1>
    </div>
    <div className="absolute bottom-12 left-12 md:left-24 text-xs tracking-widest opacity-50">
      {new Date().getFullYear()} © PRESENTATION
    </div>
  </div>
);

const SplitImageLeftSlide: React.FC<{ slide: SlideContent }> = ({ slide }) => (
  <div className="h-full w-full flex flex-col md:flex-row">
    <div className="w-full md:w-1/2 h-1/2 md:h-full relative bg-gray-200 overflow-hidden">
       {slide.imagePlaceholder && (
         <img src={slide.imagePlaceholder} className="object-cover w-full h-full" alt="slide visual" />
       )}
       <div className="absolute top-8 left-8 text-[12rem] font-display font-bold text-white opacity-80 mix-blend-overlay leading-none">
         {slide.number}
       </div>
    </div>
    <div className="w-full md:w-1/2 h-1/2 md:h-full p-12 md:p-24 flex flex-col justify-center">
      <motion.h2 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-5xl md:text-7xl font-bold font-display mb-12 uppercase leading-none"
      >
        {slide.title}
      </motion.h2>
      <div className="h-2 w-24 bg-blue-600 mb-12"></div>
      {slide.content?.heading && (
        <h3 className="text-xl font-bold mb-6 uppercase tracking-widest text-gray-500">{slide.content.heading}</h3>
      )}
      <div className="space-y-6 text-lg md:text-2xl leading-relaxed font-light opacity-90 font-sans">
        {Array.isArray(slide.content?.body) ? (
            slide.content?.body.map((line, i) => <p key={i}>{line}</p>)
        ) : (
            <p>{slide.content?.body}</p>
        )}
      </div>
    </div>
  </div>
);

const SplitTextLeftSlide: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  const isDark = slide.theme === 'dark';
  
  return (
    <div className="h-full w-full flex flex-col md:flex-row">
      <div className={`w-full md:w-1/2 h-full p-12 md:p-24 flex flex-col justify-center border-r ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          <span className={`text-8xl md:text-9xl font-display font-bold mb-4 block leading-none ${isDark ? 'text-white/20' : 'text-gray-200'}`}>
              {slide.number}
          </span>
          <h2 className="text-5xl md:text-7xl font-bold font-display mb-8 uppercase leading-[0.9] tracking-tight">
              {slide.title}
          </h2>
          <p className="text-sm font-bold uppercase tracking-wider mb-12 text-blue-600">
              {slide.subtitle}
          </p>
          <div className="text-xl md:text-2xl leading-relaxed font-sans font-light">
              {Array.isArray(slide.content?.body) ? slide.content?.body[0] : slide.content?.body}
          </div>
      </div>
      <div className={`w-full md:w-1/2 h-full p-12 md:p-24 flex flex-col justify-center ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
         <div className="space-y-12">
            {Array.isArray(slide.content?.body) && slide.content.body.slice(1).map((point, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 + idx * 0.1 }}
                 className="border-l-4 border-current pl-8"
               >
                  <p className="text-2xl md:text-3xl font-sans font-light leading-relaxed">{point}</p>
               </motion.div>
            ))}
            {/* Fallback if body is string or subpoints exist in this layout context */}
            {slide.content?.subPoints?.map((point, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 + idx * 0.1 }}
                 className="border-l-4 border-current pl-8"
               >
                  <h4 className="text-2xl font-display font-bold mb-2 uppercase">{point.title}</h4>
                  <p className={`text-lg leading-relaxed font-sans ${isDark ? 'opacity-80' : 'text-gray-600'}`}>{point.desc}</p>
               </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
};

const GridSlide: React.FC<{ slide: SlideContent }> = ({ slide }) => (
  <div className="h-full w-full p-8 md:p-20 flex flex-col justify-center">
    <div className="flex justify-between items-end mb-20 border-b border-white/20 pb-8">
        <div>
            <span className="text-sm tracking-[0.5em] uppercase block mb-4 opacity-70 font-sans">{slide.subtitle}</span>
            <h2 className="text-6xl md:text-8xl font-display font-bold uppercase leading-none">{slide.title}</h2>
        </div>
        <span className="text-6xl font-display opacity-30">{slide.number}</span>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {slide.content?.subPoints?.map((point, idx) => (
            <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="bg-white/5 p-10 border border-white/10 flex flex-col hover:bg-white/10 transition-colors group"
            >
                <span className="text-5xl font-display font-bold opacity-20 mb-8 group-hover:text-blue-500 group-hover:opacity-100 transition-all">0{idx + 1}</span>
                <div>
                    <h3 className="text-3xl font-display font-bold mb-4">{point.title}</h3>
                    <p className="opacity-80 leading-relaxed text-lg font-sans font-light">{point.desc}</p>
                </div>
            </motion.div>
        ))}
    </div>
  </div>
);

const MinimalCenterSlide: React.FC<{ slide: SlideContent }> = ({ slide }) => (
    <div className="h-full w-full flex flex-col justify-center items-center p-12 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[25vw] font-display font-bold opacity-5 pointer-events-none select-none text-current">
            {slide.number}
        </div>
        <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-display font-bold mb-12 uppercase relative z-10 tracking-tight"
        >
            {slide.title}
        </motion.h2>
        <div className="w-32 h-2 bg-blue-600 mb-16 relative z-10"></div>
        <div className="max-w-4xl space-y-8 text-2xl md:text-4xl font-light font-sans relative z-10 leading-relaxed">
             {Array.isArray(slide.content?.body) ? (
                 slide.content?.body.map((line, i) => <p key={i}>{line}</p>)
             ) : (
                 <p>{slide.content?.body}</p>
             )}
        </div>
    </div>
);

const ListSlide: React.FC<{ slide: SlideContent }> = ({ slide }) => (
    <div className="h-full w-full p-12 md:p-24 flex flex-col md:flex-row items-center justify-center">
        <div className="w-full md:w-1/3 mb-12 md:mb-0">
             <span className="block text-9xl font-display font-bold opacity-10 -ml-2 mb-8 leading-none">{slide.number}</span>
             <h2 className="text-6xl font-display font-bold uppercase leading-none mb-6">{slide.title}</h2>
             <p className="text-sm tracking-widest uppercase opacity-60 font-sans font-bold">{slide.subtitle}</p>
        </div>
        <div className="w-full md:w-2/3 md:pl-32 space-y-16">
            {slide.content?.subPoints?.map((point, idx) => (
                <motion.div 
                    key={idx} 
                    className="flex group items-start"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * idx }}
                >
                    <div className="mr-10 pt-3">
                        <div className="w-4 h-4 bg-current group-hover:text-blue-600 transition-colors rounded-none transform rotate-45"></div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-display font-bold mb-3 uppercase group-hover:text-blue-600 transition-colors">{point.title}</h3>
                        <p className="opacity-70 text-xl leading-relaxed font-sans">{point.desc}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    </div>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlideIndex((prev) => prev + 1);
    }
  }, [currentSlideIndex]);

  const prevSlide = useCallback(() => {
    if (currentSlideIndex > 0) {
      setDirection(-1);
      setCurrentSlideIndex((prev) => prev - 1);
    }
  }, [currentSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault(); // Prevent scrolling on space
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = SLIDES[currentSlideIndex];

  // Animation variants
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const renderSlideContent = () => {
    switch (slide.layout) {
      case SlideLayout.TITLE: return <TitleSlide slide={slide} />;
      case SlideLayout.SPLIT_IMAGE_LEFT: return <SplitImageLeftSlide slide={slide} />;
      case SlideLayout.SPLIT_TEXT_LEFT: return <SplitTextLeftSlide slide={slide} />;
      case SlideLayout.GRID: return <GridSlide slide={slide} />;
      case SlideLayout.MINIMAL_CENTER: return <MinimalCenterSlide slide={slide} />;
      case SlideLayout.LIST: return <ListSlide slide={slide} />;
      default: return <TitleSlide slide={slide} />;
    }
  };

  return (
    <div className={`w-screen h-screen overflow-hidden transition-colors duration-700 ease-in-out relative ${slide.theme === 'dark' ? 'bg-[#111] text-white' : 'bg-[#F5F5F5] text-[#111]'}`}>
      
      {/* Top Bar / Navigation Indicator */}
      <div className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50 pointer-events-none mix-blend-difference text-white">
        <div className="text-xs font-bold tracking-[0.2em] font-sans">VOCATIONAL TRAINING AI GUIDE</div>
        <div className="flex space-x-1">
          {SLIDES.map((_, idx) => (
             <div 
               key={idx} 
               className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlideIndex ? 'bg-white w-8' : 'bg-white/30 w-2'}`}
             />
          ))}
        </div>
        <div className="text-xs font-bold tracking-widest font-sans">{currentSlideIndex + 1} / {SLIDES.length}</div>
      </div>

      {/* Main Slide Area */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentSlideIndex}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
        >
          {renderSlideContent()}
        </motion.div>
      </AnimatePresence>

      {/* Control Overlay (Mobile/Mouse friendly) */}
      <div className="absolute bottom-12 right-12 z-50 flex space-x-4">
        <button 
          onClick={prevSlide} 
          disabled={currentSlideIndex === 0}
          className="p-4 rounded-full border border-current hover:bg-current hover:bg-opacity-10 disabled:opacity-30 transition-all focus:outline-none"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide} 
          disabled={currentSlideIndex === SLIDES.length - 1}
          className="p-4 rounded-full border border-current hover:bg-current hover:bg-opacity-10 disabled:opacity-30 transition-all focus:outline-none"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Spacebar Hint */}
      {currentSlideIndex === 0 && (
         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-xs tracking-[0.3em] opacity-40 uppercase animate-pulse font-sans"
         >
            Press Space to Start
         </motion.div>
      )}
    </div>
  );
};

export default App;