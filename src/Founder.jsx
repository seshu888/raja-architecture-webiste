import { motion } from "framer-motion";
import { styles } from "./styles";
import { textVariant, fadeIn, scaleIn, rotateIn, staggerContainer } from "./motion";
import StarWrapper from "./SectionWrapper";

const Founder = () => {
  const achievements = [
    { number: "25+", label: "Years Experience" },
    { number: "15+", label: "Awards" },
    { number: "100+", label: "Projects" },
    { number: "MA", label: "Education" },
  ];

  return (
    <section className="relative w-full min-h-screen bg-white overflow-hidden pb-20">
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

      <div className={`relative z-10 ${styles.padding} max-w-7xl mx-auto`}>
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div variants={textVariant(0.2)}>
            <p className={styles.sectionSubText}>Visionary Leadership</p>
            <h2 className={styles.sectionHeadText}>Founder</h2>
            <motion.div
              variants={fadeIn("left", "spring", 0.4, 1)}
              className="h-0.5 bg-black w-24 mt-4"
            />
          </motion.div>

          <div className="mt-12 flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              variants={rotateIn(0.3, 0.8)}
              whileHover={{ 
                scale: 1.03,
                rotate: -2,
                transition: { duration: 0.3 }
              }}
              className="lg:w-1/3 relative"
            >
              {/* Decorative frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -inset-4 border-2 border-black opacity-20"
              />
              <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 transition-all duration-300">
                <motion.img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
                  alt="Founder"
                  className="w-full h-auto"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              
              {/* Signature animation */}
              <motion.div
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
                className="mt-6"
              >
                <svg className="w-full h-16" viewBox="0 0 200 60">
                  <motion.path
                    d="M10 40 Q50 10, 90 40 T170 40"
                    stroke="black"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: 0.7 }}
                  />
                </svg>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                  className="text-center text-sm text-gray-600 mt-2"
                >
                  Raja Thukaram
                </motion.p>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeIn("right", "spring", 0.5, 1)}
              className="lg:w-2/3 space-y-8"
            >
              <div>
                <motion.h3 
                  className="text-4xl font-bold text-black mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  Raja Thukaram
                </motion.h3>
                <motion.p 
                  className="text-xl text-gray-600 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  Founder & Principal Architect
                </motion.p>
              </div>

              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  With over 25 years of experience in the field of architecture,
                  Raja Thukaram founded Raja Designs with a vision to create
                  spaces that transcend the ordinary. His passion for design
                  excellence and sustainable architecture has shaped the firm's
                  philosophy and approach.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  A graduate of the prestigious School of Architecture, Raja Thukaram
                  has led numerous award-winning projects across residential,
                  commercial, and institutional sectors. His work is characterized
                  by a deep understanding of context, innovative use of materials,
                  and a commitment to environmental responsibility.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  Under his leadership, Raja Designs has grown into a respected name
                  in architecture, known for delivering projects that combine
                  aesthetic beauty with functional excellence. Raja Thukaram believes
                  that great architecture has the power to transform lives and
                  communities.
                </motion.p>
              </div>

              {/* Achievements Grid */}
              <motion.div
                variants={staggerContainer(0.1, 0.3)}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
              >
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn(index * 0.1, 0.6)}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -5,
                      transition: { duration: 0.3 }
                    }}
                    className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200 transition-all duration-300 text-center cursor-pointer group hover:bg-white"
                  >
                    <motion.p 
                      className="text-3xl font-bold text-black mb-1"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.8 + index * 0.1
                      }}
                    >
                      {achievement.number}
                    </motion.p>
                    <p className="text-gray-600 text-sm group-hover:text-black transition-colors">
                      {achievement.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StarWrapper(Founder, "founder");
