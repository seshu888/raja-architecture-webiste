import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { styles } from "./styles";
import { textVariant, fadeIn, staggerContainer } from "./motion";
import { useNavigate } from "react-router-dom";
import StarWrapper from "./SectionWrapper";
import { getAllProjects } from "./data/projects";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/project/${project.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -15,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="group cursor-pointer h-full"
      onClick={handleClick}
    >
      <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden transition-all duration-500 hover:shadow-2xl h-full flex flex-col relative w-full mx-auto">
        
        <div className="relative overflow-hidden h-48 sm:h-56 md:h-64">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.15, rotate: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          
          {/* Gradient overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={false}
          />
          
          {/* Animated overlay on hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileHover={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white/95 px-6 py-3 rounded-lg border-2 border-black"
            >
              <span className="text-black text-lg font-bold flex items-center gap-2">
                View Details
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.div>
          </motion.div>

          {/* Year badge with animation */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="absolute top-4 right-4 bg-white px-4 py-2 border-2 border-black shadow-lg"
          >
            <span className="text-black font-bold text-sm">{project.year}</span>
          </motion.div>
        </div>
        
        <div className="p-4 sm:p-6 flex-1 flex flex-col relative z-10">
          <div className="flex justify-between items-start mb-2">
            <motion.h3 
              className="text-lg sm:text-xl font-bold text-black group-hover:text-gray-700 transition-colors"
              whileHover={{ x: 5 }}
            >
              {project.title}
            </motion.h3>
          </div>
          
          <motion.p 
            className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 group-hover:text-black transition-colors"
            whileHover={{ x: 3 }}
          >
            {project.location}
          </motion.p>
          
          <p className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4 flex-1 leading-relaxed">
            {project.description}
          </p>
          
          <motion.button
            whileHover={{ x: 8, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-black font-semibold flex items-center gap-2 group-hover:gap-4 transition-all self-start"
          >
            View Details
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                repeatType: "loop"
              }}
            >
              →
            </motion.span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const allProjects = getAllProjects();
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
    skipSnaps: false,
  }, [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]);

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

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
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div variants={textVariant(0.2)}>
            <p className={styles.sectionSubText}>Our Work</p>
            <h2 className={styles.sectionHeadText}>Projects</h2>
            <motion.div
              variants={fadeIn("left", "spring", 0.4, 1)}
              className="h-0.5 bg-black w-24 mt-4"
            />
          </motion.div>

          <motion.p
            variants={fadeIn("up", "spring", 0.6, 1)}
            className="mt-4 sm:mt-6 text-gray-700 text-base sm:text-lg max-w-2xl mb-8 sm:mb-12 px-4 sm:px-0"
          >
            Explore our portfolio of innovative architectural designs that
            showcase our commitment to excellence and creativity.
          </motion.p>

          {/* Embla Carousel Container */}
          <div className="relative md:mx-12 lg:mx-16">
            <div className="relative">
              <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                <div className="flex">
                  {allProjects.map((project) => (
                    <div 
                      key={project.id}
                      className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-3 sm:pl-0 pr-3 sm:pr-6"
                    >
                      <ProjectCard project={project} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons - Hidden on Mobile */}
              <motion.button
                className={`hidden md:flex absolute left-0 z-30 w-12 h-12 bg-black text-white cursor-pointer items-center justify-center rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 ${
                  !prevBtnEnabled ? "opacity-50 cursor-not-allowed" : ""
                }`}
                style={{ 
                  left: '-64px',
                  top: '50%',
                  transformOrigin: 'center center'
                }}
                initial={{ y: '-50%', scale: 1 }}
                animate={{ y: '-50%', scale: 1 }}
                onClick={scrollPrev}
                disabled={!prevBtnEnabled}
                whileHover={prevBtnEnabled ? { scale: 1.1, y: '-50%' } : { y: '-50%' }}
                whileTap={prevBtnEnabled ? { scale: 0.95, y: '-50%' } : { y: '-50%' }}
              >
                <span className="text-xl font-bold leading-none">←</span>
              </motion.button>

              <motion.button
                className={`hidden md:flex absolute right-0 z-30 w-12 h-12 bg-black text-white cursor-pointer items-center justify-center rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 ${
                  !nextBtnEnabled ? "opacity-50 cursor-not-allowed" : ""
                }`}
                style={{ 
                  right: '-64px',
                  top: '50%',
                  transformOrigin: 'center center'
                }}
                initial={{ y: '-50%', scale: 1 }}
                animate={{ y: '-50%', scale: 1 }}
                onClick={scrollNext}
                disabled={!nextBtnEnabled}
                whileHover={nextBtnEnabled ? { scale: 1.1, y: '-50%' } : { y: '-50%' }}
                whileTap={nextBtnEnabled ? { scale: 0.95, y: '-50%' } : { y: '-50%' }}
              >
                <span className="text-xl font-bold leading-none">→</span>
              </motion.button>
            </div>

            {/* Pagination Dots - Smaller on Mobile */}
            <div className="flex justify-center gap-2 mt-6 sm:mt-8">
              {allProjects.map((_, index) => (
                <motion.button
                  key={index}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                    index === selectedIndex 
                      ? "bg-black w-6 sm:w-8" 
                      : "bg-gray-300 hover:bg-gray-500 w-1.5 sm:w-2"
                  }`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StarWrapper(Projects, "projects");
