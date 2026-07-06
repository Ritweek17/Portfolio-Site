import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaCode, FaEnvelope } from "react-icons/fa";

function Contact() {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Ritweek17",
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ritweek17/",
      icon: FaLinkedin,
    },
    {
      name: "Coding Profiles",
      url: "https://lnkd.in/gfWqr8HD",
      icon: FaCode,
    },
    {
      name: "Email",
      url: "mailto:ritweekdubey2006@gmail.com",
      icon: FaEnvelope,
    }
  ];

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-8 py-32"
    >
      <div className="bg-[#0D1B29] rounded-[40px] p-12 border border-white/5 relative overflow-hidden">
        {/* Background glow shadow inside the card */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-orange-500/5 rounded-full blur-[100px]" />

        <p className="text-orange-500 tracking-widest text-sm uppercase">
          CONTACT
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          Let's Work Together
        </h1>

        <p className="text-gray-400 mt-8 text-lg max-w-2xl leading-8">
          I'm always interested in new opportunities, collaborations,
          and exciting projects. Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Contact details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-gray-500 mb-2 uppercase text-xs font-bold tracking-wider">
                Email
              </h3>
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold hover:text-orange-500 transition-colors duration-300">
                <a href="mailto:ritweekdubey2006@gmail.com">
                  ritweekdubey2006@gmail.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-gray-500 mb-2 uppercase text-xs font-bold tracking-wider">
                Location
              </h3>
              <p className="text-xl sm:text-2xl font-semibold">
                Ghaziabad, India
              </p>
            </div>
          </div>

          {/* Social connections */}
          <div>
            <h3 className="text-gray-500 mb-4 uppercase text-xs font-bold tracking-wider">
              Connect With Me
            </h3>
            
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name === "Email" ? "Send Email to Ritweek" : `Visit my ${social.name} profile`}
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      flex
                      items-center
                      justify-center
                      bg-[#08121C]
                      border
                      border-[#1F3A52]/50
                      text-2xl
                      text-gray-400
                      hover:text-orange-500
                      hover:border-orange-500/50
                      transition-all
                      duration-300
                    "
                    whileHover={{
                      scale: 1.1,
                      y: -5,
                      boxShadow: "0 10px 25px rgba(249, 115, 22, 0.25)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    title={social.name}
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-12">
          <motion.a
            href="mailto:ritweekdubey2006@gmail.com"
            aria-label="Send Email to Ritweek"
            className="
              inline-flex
              items-center
              gap-3
              bg-orange-500
              text-white
              font-semibold
              px-8
              py-4
              rounded-2xl
              hover:bg-orange-600
              transition-all
              duration-300
              shadow-lg
            "
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(249, 115, 22, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEnvelope className="text-xl" />
            <span>Say Hello</span>
          </motion.a>
        </div>

      </div>
    </section>
  );
}

export default Contact;