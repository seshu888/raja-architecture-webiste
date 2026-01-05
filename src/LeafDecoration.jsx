import { motion } from "framer-motion";

const LeafDecoration = () => {
  return (
    <>
      {/* Top Left Leaf */}
      <motion.div
        className="fixed top-0 left-0 z-10 pointer-events-none"
        initial={{ opacity: 0, scale: 0, rotate: -35 }}
        animate={{ 
          opacity: [0.15, 0.2, 0.15],
          scale: 1,
          rotate: [-35, -30, -35],
        }}
        transition={{ 
          opacity: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: {
            duration: 1.5,
            ease: "easeOut"
          },
          rotate: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        style={{ transformOrigin: "top left" }}
      >
        <svg
          width="150"
          height="150"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-black"
          style={{ opacity: 0.18 }}
        >
          <path
            d="M12 2C10 2 8 3.5 7 5.5C6 7.5 5.5 9.5 6 11.5C6.5 13.5 8 15 10 15.5C11 15.7 12 15.7 13 15.5C15 15 16.5 13.5 17 11.5C17.5 9.5 17 7.5 16 5.5C15 3.5 14 2 12 2Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <path
            d="M12 2L12 15.5"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Top Right Leaf */}
      <motion.div
        className="fixed top-0 right-0 z-0 pointer-events-none"
        initial={{ opacity: 0, scale: 0, rotate: 35 }}
        animate={{ 
          opacity: [0.15, 0.2, 0.15],
          scale: 1,
          rotate: [35, 40, 35],
        }}
        transition={{ 
          opacity: {
            duration: 4,
            delay: 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: {
            duration: 1.5,
            delay: 0.2,
            ease: "easeOut"
          },
          rotate: {
            duration: 6,
            delay: 0.3,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        style={{ transformOrigin: "top right" }}
      >
        <svg
          width="150"
          height="150"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-black"
          style={{ opacity: 0.18 }}
        >
          <path
            d="M12 2C10 2 8 3.5 7 5.5C6 7.5 5.5 9.5 6 11.5C6.5 13.5 8 15 10 15.5C11 15.7 12 15.7 13 15.5C15 15 16.5 13.5 17 11.5C17.5 9.5 17 7.5 16 5.5C15 3.5 14 2 12 2Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <path
            d="M12 2L12 15.5"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Bottom Left Leaf */}
      <motion.div
        className="fixed bottom-0 left-0 z-0 pointer-events-none"
        initial={{ opacity: 0, scale: 0, rotate: -145 }}
        animate={{ 
          opacity: [0.15, 0.2, 0.15],
          scale: 1,
          rotate: [-145, -140, -145],
        }}
        transition={{ 
          opacity: {
            duration: 4,
            delay: 1,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: {
            duration: 1.5,
            delay: 0.4,
            ease: "easeOut"
          },
          rotate: {
            duration: 6,
            delay: 0.6,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        style={{ transformOrigin: "bottom left" }}
      >
        <svg
          width="150"
          height="150"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-black"
          style={{ opacity: 0.18 }}
        >
          <path
            d="M12 2C10 2 8 3.5 7 5.5C6 7.5 5.5 9.5 6 11.5C6.5 13.5 8 15 10 15.5C11 15.7 12 15.7 13 15.5C15 15 16.5 13.5 17 11.5C17.5 9.5 17 7.5 16 5.5C15 3.5 14 2 12 2Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <path
            d="M12 2L12 15.5"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Bottom Right Leaf */}
      <motion.div
        className="fixed bottom-0 right-0 z-0 pointer-events-none"
        initial={{ opacity: 0, scale: 0, rotate: 145 }}
        animate={{ 
          opacity: [0.15, 0.2, 0.15],
          scale: 1,
          rotate: [145, 150, 145],
        }}
        transition={{ 
          opacity: {
            duration: 4,
            delay: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: {
            duration: 1.5,
            delay: 0.6,
            ease: "easeOut"
          },
          rotate: {
            duration: 6,
            delay: 0.9,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        style={{ transformOrigin: "bottom right" }}
      >
        <svg
          width="150"
          height="150"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-black"
          style={{ opacity: 0.18 }}
        >
          <path
            d="M12 2C10 2 8 3.5 7 5.5C6 7.5 5.5 9.5 6 11.5C6.5 13.5 8 15 10 15.5C11 15.7 12 15.7 13 15.5C15 15 16.5 13.5 17 11.5C17.5 9.5 17 7.5 16 5.5C15 3.5 14 2 12 2Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <path
            d="M12 2L12 15.5"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </>
  );
};

export default LeafDecoration;
