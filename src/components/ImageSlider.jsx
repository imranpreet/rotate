import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'

// Sample images data - Replace these URLs with your actual images
const images = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop',
    title: 'Summer Outfit 1',
    thumb: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&h=150&fit=crop'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop',
    title: 'Fashion Style 2',
    thumb: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=150&h=150&fit=crop'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop',
    title: 'Cool Look 3',
    thumb: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150&h=150&fit=crop'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=600&fit=crop',
    title: 'Elegant Dress 4',
    thumb: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=150&h=150&fit=crop'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=600&fit=crop',
    title: 'Modern Style 5',
    thumb: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop',
    title: 'Chic Outfit 6',
    thumb: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=150&h=150&fit=crop'
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=600&fit=crop',
    title: 'Trendy Look 7',
    thumb: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=150&h=150&fit=crop'
  }
]

const swipeConfidenceThreshold = 10000
const swipePower = (offset, velocity) => {
  return Math.abs(offset) * velocity
}

export default function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1) // 1 for right, -1 for left
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  const dragX = useMotionValue(0)
  
  // Handle window resize for responsive thumbnails
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1)
    }, 4000) // 4 seconds (1.5s entry + 0.5s display + 2s exit)
    
    return () => clearInterval(timer)
  }, [currentIndex])
  
  const paginate = (newDirection) => {
    setDirection(newDirection)
    let newIndex = currentIndex + newDirection
    if (newIndex < 0) newIndex = images.length - 1
    if (newIndex >= images.length) newIndex = 0
    setCurrentIndex(newIndex)
  }

  const goToSlide = (index) => {
    if (index === currentIndex) return
    const newDirection = index > currentIndex ? 1 : -1
    setDirection(newDirection)
    setCurrentIndex(index)
  }

  // Calculate Cover Flow style for each card
  const getCoverFlowStyle = (index) => {
    const offset = index - currentIndex
    const absOffset = Math.abs(offset)
    
    // Active (Center) card
    if (offset === 0) {
      return {
        x: 0,
        scale: 1.2,
        rotateY: 0,
        opacity: 1,
        zIndex: 50,
        filter: 'blur(0px)',
        backdropFilter: 'blur(0px)',
        boxShadow: '0 25px 50px -12px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)'
      }
    }
    
    // Left cards
    if (offset < 0) {
      return {
        x: offset * 220,
        scale: 0.8,
        rotateY: 45,
        opacity: 0.5,
        zIndex: 50 - absOffset,
        filter: 'blur(2px)',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }
    }
    
    // Right cards
    return {
      x: offset * 220,
      scale: 0.8,
      rotateY: -45,
      opacity: 0.5,
      zIndex: 50 - absOffset,
      filter: 'blur(2px)',
      backdropFilter: 'blur(8px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
    }
  }

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      
      {/* Dynamic Background - Active image with less blur */}
      <motion.div 
        key={currentIndex}
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={images[currentIndex].url}
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </motion.div>
      
      {/* Text Overlay - Left Side - Responsive */}
      <div className="absolute top-4 sm:top-8 md:top-12 left-4 sm:left-8 md:left-12 z-50 text-white pointer-events-none">
        <motion.h1 
          key={currentIndex}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight drop-shadow-2xl"
          style={{ 
            textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
            fontFamily: 'system-ui, -apple-system, sans-serif'
          }}
        >
          Summer<br />
          bensa<br />
          cool<br />
          outfit
        </motion.h1>
      </div>
      
      {/* Top Right - STYLE Text - Responsive */}
      <div className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-8 md:right-12 z-50 pointer-events-none">
        <h2 
          className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-widest drop-shadow-2xl opacity-90"
          style={{ 
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            textShadow: '2px 2px 8px rgba(0,0,0,0.8)'
          }}
        >
          STYLE
        </h2>
      </div>

      {/* Main Image Container - Only Active Image - Responsive */}
      <div 
        className="flex items-center justify-center h-[calc(100vh-120px)] sm:h-[calc(100vh-150px)] md:h-[calc(100vh-200px)] relative px-4 sm:px-8"
        style={{ perspective: '1500px' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="relative w-full max-w-[90vw] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[550px]"
            initial={{ 
              x: 600,
              y: 400,
              rotate: 90,
              opacity: 0, 
              scale: 0.3 
            }}
            animate={{ 
              x: 0,
              y: 0,
              rotate: 0,
              opacity: 1, 
              scale: 1 
            }}
            exit={{ 
              x: -500,  // Far left
              y: 650,   // Bottom
              rotate: -360,  // Full rotation
              opacity: 0, 
              scale: 0.1
            }}
            transition={{
              exit: {
                x: { 
                  type: 'tween',
                  duration: 2,  // Faster exit
                  ease: [0.43, 0.13, 0.23, 0.96]
                },
                y: { 
                  type: 'tween',
                  duration: 2,  // Faster exit
                  ease: [0.17, 0.67, 0.83, 0.67]
                },
                rotate: {
                  type: 'tween',
                  duration: 2,  // Faster rotation
                  ease: 'linear'
                }
              },
              initial: {
                type: 'spring',
                stiffness: 60,  // Fast entry
                damping: 15,
                duration: 1.5
              }
            }}
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: 'center center'
            }}
          >
          {/* Single Active Card with white border - RESPONSIVE SIZE */}
          <div
            className="relative w-full aspect-[11/14] rounded-2xl sm:rounded-3xl overflow-hidden border-4 sm:border-[6px] border-white shadow-2xl"
            style={{
              transformStyle: 'preserve-3d',
              boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.8), 0 0 50px rgba(255, 255, 255, 0.1)'
            }}
          >
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].title}
              className="w-full h-full object-cover"
              draggable="false"
            />
            
            {/* Card title - Bottom Left */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}  // Faster title display
              className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent"
            >
              <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold drop-shadow-lg">
                {images[currentIndex].title}
              </h3>
            </motion.div>
          </div>
        </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails at Bottom - Semi Circle Layout - Responsive */}
      <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 md:h-52 bg-gradient-to-t from-black via-black/95 to-transparent z-50">
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          <div className="relative w-full sm:w-[500px] md:w-[700px] h-full px-2">
            {images.map((image, index) => {
              const isActive = index === currentIndex
              const total = images.length
              const centerIndex = (total - 1) / 2
              const position = index - centerIndex
              
              // Semi-circle calculations for D-shape - Responsive radius and angle
              const isMobile = windowWidth < 640
              const isTablet = windowWidth >= 640 && windowWidth < 1024
              
              const angle = isMobile ? position * 15 : (isTablet ? position * 18 : position * 20)
              const radius = isMobile ? 160 : (isTablet ? 200 : 240)
              const angleRad = (angle * Math.PI) / 180
              
              // Calculate X and Y positions for semi-circle arc
              const xPos = Math.sin(angleRad) * radius
              const yPos = -Math.abs(Math.cos(angleRad) * radius) + radius - (isMobile ? 60 : (isTablet ? 75 : 90))
              
              // Responsive thumbnail sizes
              const activeSize = isMobile ? 60 : (isTablet ? 80 : 100)
              const inactiveSize = isMobile ? 45 : (isTablet ? 55 : 70)
              
              return (
                <motion.button
                  key={image.id}
                  onClick={() => goToSlide(index)}
                  className={`absolute rounded-full overflow-hidden border-[3px] sm:border-[4px] md:border-[5px] ${
                    isActive ? 'border-white shadow-xl shadow-white/30' : 'border-white/50'
                  } hover:border-white transition-all cursor-pointer bg-white`}
                  style={{
                    left: '50%',
                    bottom: isMobile ? '10px' : (isTablet ? '15px' : '20px'),
                    transformOrigin: 'center'
                  }}
                  animate={{
                    x: xPos,
                    y: yPos,
                    width: isActive ? activeSize : inactiveSize,
                    height: isActive ? activeSize : inactiveSize,
                    scale: isActive ? 1.15 : 1
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22
                  }}
                  whileHover={{ scale: isActive ? 1.2 : 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={image.thumb}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Active indicator glow */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 ring-[3px] sm:ring-[4px] md:ring-[6px] ring-purple-400/70 rounded-full"
                      style={{
                        boxShadow: '0 0 20px rgba(168, 85, 247, 0.6), inset 0 0 20px rgba(168, 85, 247, 0.2)'
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {/* Overlay for inactive thumbnails */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-black/40 rounded-full" />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
