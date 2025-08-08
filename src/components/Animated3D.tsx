import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Users, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

const Animated3D = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      const rotateX = (y - centerY) / 10
      const rotateY = (centerX - x) / 10
      
      containerRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
      
      return () => {
        container.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])

  const icons = [
    { icon: GraduationCap, color: 'text-blue-500', delay: 0 },
    { icon: BookOpen, color: 'text-green-500', delay: 0.2 },
    { icon: Users, color: 'text-purple-500', delay: 0.4 },
    { icon: Award, color: 'text-orange-500', delay: 0.6 }
  ]

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
             <Link to="/programs" className="group block">
        {/* 3D Container */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-[400px] h-[400px] transform-gpu transition-transform duration-300 ease-out cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
        {/* Floating Icons */}
        {icons.map((item, index) => (
          <motion.div
            key={index}
            initial={{ 
              opacity: 0, 
              y: 50,
              rotateX: 0,
              rotateY: 0,
              z: 0
            }}
            animate={{ 
              opacity: 1, 
              y: 0,
              rotateX: [0, 360],
              rotateY: [0, 360],
              z: [0, 100, 0]
            }}
            transition={{ 
              duration: 3,
              delay: item.delay,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
                         className={`absolute inset-0 flex items-center justify-center ${item.color}`}
             style={{
               transform: `translateZ(${index * 30}px) rotateX(${index * 45}deg) rotateY(${index * 45}deg)`
             }}
           >
             <div className="relative magnetic-hover">
               <item.icon className="w-20 h-20" />
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full blur-sm animate-pulse" />
             </div>
           </motion.div>
        ))}

        {/* Central Sphere */}
        <motion.div
          initial={{ scale: 0, rotateX: 0, rotateY: 0 }}
          animate={{ 
            scale: 1,
            rotateX: [0, 360],
            rotateY: [0, 360]
          }}
          transition={{ 
            duration: 4,
            delay: 0.5,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
                     <div className="w-32 h-32 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center magnetic-hover">
             <GraduationCap className="w-16 h-16 text-white" />
           </div>
        </motion.div>

        {/* Orbiting Elements */}
        {[...Array(6)].map((_, index) => (
          <motion.div
            key={`orbit-${index}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              rotateX: [0, 360],
              rotateY: [0, 360]
            }}
            transition={{ 
              duration: 6,
              delay: index * 0.5,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 flex items-center justify-center"
                         style={{
               transform: `rotateY(${index * 60}deg) translateZ(160px)`
             }}
           >
             <div className="w-6 h-6 bg-gradient-to-r from-blue-300 to-purple-300 rounded-full shadow-lg magnetic-hover" />
          </motion.div>
        ))}

        {/* Background Particles */}
        {[...Array(20)].map((_, index) => (
          <motion.div
            key={`particle-${index}`}
            initial={{ 
              opacity: 0,
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
              z: Math.random() * 200 - 100
            }}
            animate={{ 
              opacity: [0, 1, 0],
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
              z: Math.random() * 200 - 100
            }}
            transition={{ 
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-3 h-3 bg-blue-300 rounded-full"
            style={{
              transform: `translate3d(${Math.random() * 500 - 250}px, ${Math.random() * 500 - 250}px, ${Math.random() * 300 - 150}px)`
            }}
          />
        ))}

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
      </motion.div>
       
       {/* Interactive Text */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6, delay: 0.8 }}
         className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center"
       >
         <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 magnetic-hover">
           <p className="text-white font-semibold text-lg mb-2">Explore Our Programs</p>
           <p className="text-primary-200 text-sm">Click to discover our academic offerings</p>
         </div>
       </motion.div>
     </Link>
   </div>
 )
}

export default Animated3D
