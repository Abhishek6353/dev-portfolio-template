import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react'
import { contactInfo, socialLinks } from '../data/portfolio'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Map icon names to actual icon components
  const iconMap = {
    Mail,
    Phone,
    MapPin,
    Linkedin,
    Github,
    Twitter
  }

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto text-balance">
            I'm always interested in new opportunities and exciting projects.
            Feel free to reach out if you'd like to collaborate or just say hello!
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Contact Information Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {/* Primary Contact Info (Email, Phone, Location) */}
            {contactInfo.map((info) => {
              const IconComponent = iconMap[info.icon as keyof typeof iconMap]
              return (
                <div
                  key={info.title}
                  className="flex flex-col items-center text-center p-8 rounded-2xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="p-4 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 mb-6">
                    <IconComponent size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {info.title}
                  </h4>
                  <a
                    href={info.link}
                    className="text-lg text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 break-all"
                  >
                    {info.value}
                  </a>
                </div>
              )
            })}

            {/* Social IDs (LinkedIn & GitHub) */}
            {socialLinks.map((social) => {
              const IconComponent = iconMap[social.icon as keyof typeof iconMap]
              const displayId = social.url.split('/').filter(Boolean).pop() || social.url;
              return (
                <div
                  key={social.name}
                  className="flex flex-col items-center text-center p-8 rounded-2xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className={`p-4 rounded-full bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 mb-6 ${social.color}`}>
                    <IconComponent size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {social.name}
                  </h4>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {displayId}
                  </a>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact