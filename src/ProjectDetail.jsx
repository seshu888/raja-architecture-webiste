import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeIn, scaleIn, staggerContainer, textVariant } from "./motion";
import { styles } from "./styles";
import { getProjectById } from "./data/projects";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = getProjectById(Number(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-black text-xl mb-4">Project not found</p>
          <motion.button
            onClick={() => navigate(-1)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-black text-white rounded-none border-2 border-black hover:bg-white hover:text-black transition-all"
          >
            Back to Projects
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden">
      {/* Architecture Background Image */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 1.5 }}
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />

      <div className={`relative z-10 ${styles.padding} max-w-7xl mx-auto`}>
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          animate="show"
        >
          {/* Back Button */}
          <motion.button
            variants={fadeIn("left", "spring", 0.2, 0.8)}
            whileHover={{ x: -5, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 text-black hover:text-gray-600 transition-colors w-fit group"
          >
            <motion.span
              animate={{ x: [0, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
            >
              ←
            </motion.span>
            Back to Projects
          </motion.button>

          {/* Project Header */}
          <motion.div
            variants={textVariant(0.3)}
            className="mb-12"
          >
            <motion.h1 
              className={`${styles.sectionHeadText} mb-4`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {project.title}
            </motion.h1>
            <motion.div 
              className="flex flex-wrap gap-4 text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                {project.location}
              </motion.span>
              <span>•</span>
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                {project.year}
              </motion.span>
              <span>•</span>
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="px-3 py-1 bg-black text-white text-sm font-semibold"
              >
                {project.status}
              </motion.span>
            </motion.div>
            
            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
              className="h-0.5 bg-black w-32 mt-6"
              style={{ transformOrigin: "left" }}
            />
          </motion.div>

          {/* Main Image */}
          <motion.div
            variants={scaleIn(0.4, 1)}
            whileHover={{ scale: 1.02 }}
            className="mb-12 rounded-lg overflow-hidden border-2 border-gray-200 transition-all duration-300"
          >
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-[500px] object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </motion.div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* Description */}
            <motion.div
              variants={fadeIn("left", "spring", 0.5, 1)}
              className="lg:col-span-2"
            >
              <motion.h2 
                className="text-3xl font-bold text-black mb-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                Overview
              </motion.h2>
              <motion.p 
                className="text-gray-700 text-lg leading-relaxed mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                {project.detailedDescription || project.description}
              </motion.p>
              <motion.h3 
                className="text-2xl font-bold text-black mb-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                Key Features
              </motion.h3>
              <ul className="space-y-4">
                {project.details.map((detail, index) => (
                  <motion.li
                    key={index}
                    variants={scaleIn(0.8 + index * 0.1, 0.5)}
                    whileHover={{ x: 5, scale: 1.02 }}
                    className="flex items-start gap-4 p-4 bg-gray-50 hover:bg-gray-100 border-l-4 border-black transition-all duration-300 cursor-pointer group"
                  >
                    <motion.span 
                      className="text-black mt-1 text-xl font-bold"
                      animate={{ 
                        scale: [1, 1.2, 1],
                      }}
                      transition={{ 
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                        delay: index * 0.2
                      }}
                    >
                      •
                    </motion.span>
                    <span className="text-gray-700 group-hover:text-black transition-colors">
                      {detail}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Project Info */}
            <motion.div
              variants={fadeIn("right", "spring", 0.7, 1)}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gray-50 p-8 border-2 border-gray-200 transition-all duration-300 h-fit sticky top-24 hover:bg-white"
            >
              <motion.h3 
                className="text-2xl font-bold text-black mb-8"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                Project Info
              </motion.h3>
              <div className="space-y-6">
                {[
                  { label: "Area", value: project.area },
                  { label: "Client", value: project.client },
                  { label: "Status", value: project.status },
                  { label: "Year", value: project.year },
                  { label: "Category", value: project.category },
                ].map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="pb-4 border-b border-gray-200 last:border-0"
                  >
                    <p className="text-gray-600 text-sm mb-2">{info.label}</p>
                    <p className="text-black text-xl font-semibold">{info.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;
