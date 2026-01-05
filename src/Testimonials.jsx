import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { styles } from "./styles";
import { textVariant, fadeIn, staggerContainer } from "./motion";
import StarWrapper from "./SectionWrapper";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    id: 1,
    name: "Robert Chen",
    role: "CEO, Metropolitan Developers",
    company: "Metropolitan Developers",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
    content: "Working with this architecture firm was an absolute pleasure. Their attention to detail and innovative design solutions exceeded all our expectations. The Modern Residential Complex project was delivered on time and beyond our vision.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Director, City Cultural Board",
    company: "City Cultural Board",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    content: "The Cultural Center design perfectly captured the essence of our vision while respecting the historical context. Their ability to blend contemporary architecture with heritage elements is truly remarkable. Highly recommend!",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Thompson",
    role: "VP of Operations, Tech Innovations Inc.",
    company: "Tech Innovations Inc.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    content: "Our new Corporate Headquarters is not just a building, it's a masterpiece. The team understood our needs for collaborative spaces and created an environment that boosts productivity and employee satisfaction. Exceptional work!",
    rating: 5,
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Project Manager, Luxury Hospitality Group",
    company: "Luxury Hospitality Group",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    content: "The resort design seamlessly integrates with the natural landscape, creating an extraordinary guest experience. Their sustainable approach and attention to luxury details make them our go-to architecture firm for future projects.",
    rating: 5,
  },
  {
    id: 5,
    name: "David Martinez",
    role: "Chancellor, State University System",
    company: "State University System",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    content: "The Educational Campus design promotes innovation and collaboration. Students and faculty are thrilled with the flexible learning spaces and sustainable features. This firm truly understands educational architecture.",
    rating: 5,
  },
  {
    id: 6,
    name: "Lisa Anderson",
    role: "CFO, Regional Health System",
    company: "Regional Health System",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    content: "The Medical Facility combines functionality with a healing environment. The patient-centered design and advanced medical equipment integration showcase their expertise. Our patients and staff are impressed with the results.",
    rating: 5,
  },
];

const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, index) => (
        <motion.svg
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="w-5 h-5 text-black"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </motion.svg>
      ))}
    </div>
  );
};

const TestimonialCard = ({ testimonial }) => {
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
      className="bg-white border-2 border-gray-200 rounded-lg p-5 sm:p-8 transition-all duration-500 hover:shadow-xl group h-full flex flex-col relative w-full mx-auto"
    >
      
      {/* Quote Icon */}
      <motion.div 
        className="text-4xl sm:text-6xl text-black opacity-10 mb-3 sm:mb-4"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 0.1, scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 200,
          damping: 15,
        }}
      >
        "
      </motion.div>

      {/* Star Rating */}
      <StarRating rating={testimonial.rating} />

      {/* Testimonial Content */}
      <p className="text-gray-700 text-sm sm:text-lg leading-relaxed mb-4 sm:mb-6 group-hover:text-black transition-colors flex-1">
        {testimonial.content}
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-3 sm:gap-4 pt-4 sm:pt-6 border-t-2 border-gray-200 transition-colors">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-gray-200 transition-all duration-300 flex-shrink-0"
        >
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div>
          <h4 className="text-black font-bold text-base sm:text-lg mb-1">
            {testimonial.name}
          </h4>
          <p className="text-gray-600 text-xs sm:text-sm group-hover:text-black transition-colors">
            {testimonial.role}
          </p>
          <p className="text-gray-500 text-xs group-hover:text-gray-700 transition-colors">
            {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: "start",
    dragFree: false,
    containScroll: "trimSnaps",
  }, [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]);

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
            <p className={styles.sectionSubText}>Client Voices</p>
            <h2 className={styles.sectionHeadText}>Testimonials</h2>
            <motion.div
              variants={fadeIn("left", "spring", 0.4, 1)}
              className="h-0.5 bg-black w-24 mt-4"
            />
          </motion.div>

          <motion.p
            variants={fadeIn("up", "spring", 0.6, 1)}
            className="mt-6 text-gray-700 text-lg max-w-3xl mb-12"
          >
            Discover what our clients say about working with us. Their success
            stories reflect our commitment to excellence in every project.
          </motion.p>

          {/* Embla Carousel Container */}
          <div className="relative md:mx-12 lg:mx-16">
            <div className="relative">
              <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                <div className="flex">
                  {testimonials.map((testimonial) => (
                    <div 
                      key={testimonial.id}
                      className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-3 sm:pl-0 pr-3 sm:pr-6"
                    >
                      <TestimonialCard testimonial={testimonial} />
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
              {testimonials.map((_, index) => (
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

          {/* Bottom decorative element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 flex justify-center gap-8"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.5, rotate: 45 }}
                className="w-2 h-2 bg-black rounded-full"
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StarWrapper(Testimonials, "testimonials");
