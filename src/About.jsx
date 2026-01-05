import { motion } from "framer-motion";
import { styles } from "./styles";
import { textVariant, fadeIn, scaleIn, rotateIn, staggerContainer } from "./motion";
import StarWrapper from "./SectionWrapper";

const About = () => {
  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "15+", label: "Years Experience" },
    { number: "20+", label: "Awards Won" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  return (
    <section className="relative w-full min-h-screen bg-white overflow-hidden pt-16 sm:pt-20 pb-20">
      {/* Architecture Background Image */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 0.05, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />

      {/* Animated decorative lines */}
      <motion.div
        initial={{ x: "-100%" }}
        whileInView={{ x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-0 left-0 w-full h-px bg-black opacity-10"
      />
      <motion.div
        initial={{ x: "100%" }}
        whileInView={{ x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 left-0 w-full h-px bg-black opacity-10"
      />

      <div className={`relative z-10 ${styles.padding} max-w-7xl mx-auto`}>
        <motion.div 
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div variants={textVariant(0.2)}>
            <p className={styles.sectionSubText}>Introduction</p>
            <h2 className={styles.sectionHeadText}>About Us</h2>
            
            {/* Decorative line under heading */}
            <motion.div
              variants={fadeIn("left", "spring", 0.4, 1)}
              className="h-0.5 bg-black w-24 mt-4"
            />
          </motion.div>

          <div className="mt-16 flex flex-col md:flex-row gap-12 items-start">
            <motion.div
              variants={fadeIn("left", "spring", 0.3, 1)}
              className="flex-1 space-y-6"
            >
              <motion.p 
                variants={fadeIn("left", "spring", 0.5, 1)}
                className="text-gray-700 text-lg leading-relaxed"
              >
                Raja Designs is a distinguished architecture firm committed to creating
                exceptional spaces that harmonize form, function, and sustainability.
                With decades of combined experience, our team brings innovative
                design solutions to every project.
              </motion.p>
              <motion.p 
                variants={fadeIn("left", "spring", 0.7, 1)}
                className="text-gray-700 text-lg leading-relaxed"
              >
                Our philosophy centers on understanding the unique needs of our
                clients and the environment in which we build. At Raja Designs, we believe that
                great architecture is not just about aesthetics, but about creating
                spaces that enhance the quality of life.
              </motion.p>
              <motion.p 
                variants={fadeIn("left", "spring", 0.9, 1)}
                className="text-gray-700 text-lg leading-relaxed"
              >
                From residential masterpieces to commercial landmarks, Raja Designs approaches
                each project with meticulous attention to detail and a passion for
                excellence.
              </motion.p>
            </motion.div>

            {/* Stats Grid with enhanced animations */}
            <motion.div
              variants={staggerContainer(0.1, 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex-1 grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn(index * 0.1, 0.6)}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  className="bg-gray-50 p-8 rounded-lg border-2 border-gray-200 transition-all duration-300 cursor-pointer group hover:bg-white"
                >
                  <motion.h3 
                    className="text-5xl font-bold text-black mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                      delay: 0.5 + index * 0.1
                    }}
                  >
                    {stat.number}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-600 group-hover:text-black transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    {stat.label}
                  </motion.p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Additional decorative elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 flex justify-center gap-8"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.2, rotate: 45 }}
                className="w-2 h-2 bg-black rounded-full"
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StarWrapper(About, "about");
