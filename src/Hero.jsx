import { motion } from "framer-motion";
import { styles } from "./styles";
import { textVariant, fadeIn, textReveal, scaleIn } from "./motion";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden bg-white pb-16 sm:pb-20">
      {/* Architecture Background Image with animated opacity */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />

      {/* Animated architectural lines overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" style={{ zIndex: 1 }}>
        <motion.line
          x1="10%"
          y1="20%"
          x2="90%"
          y2="20%"
          stroke="black"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.line
          x1="10%"
          y1="80%"
          x2="90%"
          y2="80%"
          stroke="black"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
        />
        <motion.line
          x1="50%"
          y1="10%"
          x2="50%"
          y2="90%"
          stroke="black"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 1.5, ease: "easeInOut" }}
        />
      </svg>

      {/* Main Content */}
      <div
        className={`relative z-10 inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-col items-center justify-center h-[calc(100vh-120px)]`}
      >
        {/* Decorative elements */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 15,
            delay: 0.2,
            duration: 1 
          }}
          className="absolute top-10 left-10 w-20 h-20 border-2 border-black rounded-full opacity-20"
        />
        <motion.div
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 15,
            delay: 0.4,
            duration: 1 
          }}
          className="absolute bottom-20 right-10 w-16 h-16 border-2 border-black rounded-full opacity-20"
        />

        {/* Main Title with text reveal */}
        <motion.div
          initial="hidden"
          animate="show"
          className="text-center"
        >
          <motion.h1
            variants={textVariant(0.2)}
            className={`${styles.heroHeadText} text-center relative`}
          >
            <motion.span
              variants={textReveal(0.3)}
              className="inline-block"
              style={{ 
                clipPath: "inset(0 0 0 0)",
              }}
            >
              Architecture
            </motion.span>
            <br />
            <motion.span
              variants={textReveal(0.6)}
              className="inline-block mt-2"
            >
              Excellence
            </motion.span>
          </motion.h1>

          {/* Decorative underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeInOut" }}
            className="h-1 bg-black mx-auto mt-4"
            style={{ width: "200px", transformOrigin: "center" }}
          />
        </motion.div>

        {/* Subtitle with staggered animation */}
        <motion.p
          variants={fadeIn("up", "spring", 0.9, 1.2)}
          className={`${styles.heroSubText} mt-8 text-center max-w-3xl`}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            Designing timeless spaces that blend innovation with tradition,
          </motion.span>
          <br className="sm:block hidden" />
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            creating architecture that speaks to the soul.
          </motion.span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-8 sm:mt-12 flex gap-4 sm:gap-6 flex-wrap justify-center px-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-black text-white text-sm sm:text-base font-semibold rounded-none border-2 border-black hover:bg-white hover:text-black transition-all duration-300 w-full sm:w-auto"
          >
            View Projects
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black text-sm sm:text-base font-semibold rounded-none border-2 border-black hover:bg-black hover:text-white transition-all duration-300 w-full sm:w-auto"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
