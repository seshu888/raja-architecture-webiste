import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { styles } from "./styles";
import { textVariant, fadeIn, staggerContainer } from "./motion";
import StarWrapper from "./SectionWrapper";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Lead Architect",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    bio: "20+ years of experience in sustainable design and urban planning."
  },
  {
    name: "Michael Chen",
    role: "Design Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    bio: "Specializes in innovative commercial and residential architecture."
  },
  {
    name: "Emily Rodriguez",
    role: "Project Manager",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    bio: "Expert in project coordination and client relations."
  },
  {
    name: "David Kim",
    role: "Senior Architect",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    bio: "Focuses on modern residential and mixed-use developments."
  },
  {
    name: "Lisa Anderson",
    role: "Interior Designer",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    bio: "Creates harmonious interior spaces that complement architectural design."
  },
  {
    name: "James Wilson",
    role: "Structural Engineer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    bio: "Ensures structural integrity and innovative engineering solutions."
  },
];

const TeamMemberCard = ({ member }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -15,
        scale: 1.03,
        transition: { duration: 0.3 }
      }}
      className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden transition-all duration-500 hover:shadow-xl group h-full flex flex-col relative w-full"
    >
      
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
        <motion.img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.15, rotate: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        {/* Gradient overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-500"
        />
        
        {/* Role badge */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white px-4 py-2 border-2 border-black inline-block">
            <span className="text-black font-bold text-sm">{member.role}</span>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6 flex-1 flex flex-col relative z-10">
        <motion.h3 
          className="text-lg sm:text-xl font-bold text-black mb-2 group-hover:text-gray-700 transition-colors"
          whileHover={{ x: 5 }}
        >
          {member.name}
        </motion.h3>
        <p className="text-gray-700 text-xs sm:text-sm mb-4 flex-1 leading-relaxed">
          {member.bio}
        </p>
        
        {/* Social links (animated on hover) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="flex gap-3"
        >
          {["LinkedIn", "Email"].map((social, i) => (
            <motion.button
              key={social}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="px-4 py-2 text-xs border border-gray-300 text-gray-600 hover:text-black hover:bg-gray-100 transition-colors"
            >
              {social}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

const Team = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  }, [Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })]);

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
          backgroundImage: "url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920')",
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
            <p className={styles.sectionSubText}>Our People</p>
            <h2 className={styles.sectionHeadText}>Team</h2>
            <motion.div
              variants={fadeIn("left", "spring", 0.4, 1)}
              className="h-0.5 bg-black w-24 mt-4"
            />
          </motion.div>

          <motion.p
            variants={fadeIn("up", "spring", 0.6, 1)}
            className="mt-6 text-gray-700 text-lg max-w-3xl mb-12"
          >
            Our diverse team of architects, designers, and engineers brings
            together decades of collective experience and a shared passion for
            creating exceptional architecture.
          </motion.p>

          {/* Embla Carousel Container */}
          <div className="relative md:mx-12 lg:mx-16">
            <div className="relative">
              <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                <div className="flex">
                  {teamMembers.map((member, index) => (
                    <div 
                      key={index}
                      className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-3 sm:pl-0 pr-3 sm:pr-6"
                    >
                      <TeamMemberCard member={member} />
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
              {teamMembers.map((_, index) => (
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

export default StarWrapper(Team, "team");
