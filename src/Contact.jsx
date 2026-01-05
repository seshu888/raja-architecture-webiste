import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { styles } from "./styles";
import { slideIn, fadeIn, scaleIn, staggerContainer, textVariant } from "./motion";
import StarWrapper from "./SectionWrapper";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID || "service_id",
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID || "template_id",
        {
          from_name: form.name,
          to_name: "Raja Designs",
          from_email: form.email,
          to_email: "contact@rajadesigns.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY || "public_key"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. We will get back to you as soon as possible.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Something went wrong. Please try again.");
        }
      );
  };

  const contactInfo = [
    {
      title: "Address",
      content: "123 Architecture Street\nDesign District, City 12345",
      icon: "📍"
    },
    {
      title: "Phone",
      content: "+1 (555) 123-4567",
      icon: "📞"
    },
    {
      title: "Email",
      content: "contact@rajadesigns.com",
      icon: "✉️"
    },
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
            <p className={styles.sectionSubText}>Get in touch</p>
            <h3 className={styles.sectionHeadText}>Contact</h3>
            <motion.div
              variants={fadeIn("left", "spring", 0.4, 1)}
              className="h-0.5 bg-black w-24 mt-4"
            />
          </motion.div>

          <div className="mt-12 flex flex-col lg:flex-row gap-12">
            {/* Contact Information */}
            <motion.div
              variants={fadeIn("left", "spring", 0.3, 1)}
              className="flex-1 space-y-8"
            >
              <motion.p
                variants={fadeIn("left", "spring", 0.5, 1)}
                className="text-gray-700 text-lg leading-relaxed max-w-md"
              >
                We'd love to hear from you. Get in touch with us to discuss your
                next architectural project.
              </motion.p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    variants={scaleIn(0.3 + index * 0.1, 0.6)}
                    whileHover={{ 
                      x: 5,
                      transition: { duration: 0.3 }
                    }}
                    className="group"
                  >
                    <div className="flex items-start gap-4 p-4 border-2 border-gray-200 transition-all duration-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <motion.span
                        className="text-2xl"
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3,
                          delay: index * 0.5
                        }}
                      >
                        {info.icon}
                      </motion.span>
                      <div>
                        <h4 className="text-black font-semibold mb-2 group-hover:text-gray-700 transition-colors">
                          {info.title}
                        </h4>
                        <p className="text-gray-700 whitespace-pre-line">
                          {info.content}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeIn("right", "spring", 0.5, 1)}
              className="flex-1"
            >
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {[
                  { name: "name", label: "Your Name", placeholder: "Your name", type: "text" },
                  { name: "email", label: "Your Email", placeholder: "your.email@example.com", type: "email" },
                ].map((field, index) => (
                  <motion.label
                    key={field.name}
                    variants={scaleIn(0.6 + index * 0.1, 0.6)}
                    className="flex flex-col"
                  >
                    <span className="text-black font-medium mb-2">{field.label}</span>
                    <motion.input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      whileFocus={{ 
                        scale: 1.02,
                        borderColor: "#000000"
                      }}
                      className="bg-white border-2 border-gray-300 py-4 px-6 placeholder:text-gray-400 text-black rounded-none outline-none focus:border-black transition-all duration-300 font-medium"
                    />
                  </motion.label>
                ))}

                <motion.label
                  variants={scaleIn(0.8, 0.6)}
                  className="flex flex-col"
                >
                  <span className="text-black font-medium mb-2">Your Message</span>
                  <motion.textarea
                    rows={7}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    whileFocus={{ 
                      scale: 1.02,
                      borderColor: "#000000"
                    }}
                    className="bg-white border-2 border-gray-300 py-4 px-6 placeholder:text-gray-400 text-black rounded-none outline-none focus:border-black transition-all duration-300 font-medium resize-none"
                  />
                </motion.label>

                <motion.button
                  type="submit"
                  whileHover={{ 
                    scale: 1.05,
                    y: -2,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  disabled={loading}
                  className="bg-black text-white py-4 px-10 rounded-none border-2 border-black font-bold hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        ⏳
                      </motion.span>
                      Sending...
                    </span>
                  ) : (
                    "Send Message →"
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StarWrapper(Contact, "contact");
