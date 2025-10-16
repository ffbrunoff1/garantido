import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Truck, Phone, Mail, Map } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'Sobre Nós', href: '/#sobre' },
      { name: 'Nossos Serviços', href: '/#servicos' },
      { name: 'Contato', href: '/#contato' }
    ],
    products: [
      { name: 'Caminhões Grandes', href: '/produto/caminhoes-grandes' },
      { name: 'Caminhões Pequenos', href: '/produto/caminhoes-pequenos' },
      { name: 'Todos os Produtos', href: '/produtos' }
    ]
  }

  const contactInfo = [
    { icon: Phone, text: '(55) 44991-0407', href: 'tel:+5544991-0407' },
    { icon: Mail, text: 'ffbrunoff@yahoo.com.br', href: 'mailto:ffbrunoff@yahoo.com.br' },
    { icon: Map, text: 'Padre Lebret 801 G05 Bloco 03', href: '#' }
  ]

  const handleNavClick = (href) => {
    if (href.startsWith('/#')) {
      const elementId = href.substring(2)
      const element = document.getElementById(elementId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white pb-20">
      <div className="container-responsive">
        {/* Main Footer Content */}
        <div className="pt-16 pb-12">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Link to="/" className="flex items-center space-x-3 mb-6 group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="p-3 bg-primary-500 rounded-lg group-hover:bg-primary-600 transition-colors duration-300"
                >
                  <Truck size={32} className="text-white" />
                </motion.div>
                <span className="text-3xl font-bold">Garantido</span>
              </Link>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md">
                Especialistas em soluções de transporte rodoviário com caminhões grandes e pequenos. 
                Qualidade, segurança e eficiência garantidas em cada projeto.
              </p>

              <div className="space-y-4">
                {contactInfo.map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3 text-gray-300 hover:text-primary-400 transition-colors duration-300"
                    >
                      <IconComponent size={18} />
                      <span>{item.text}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Empresa</h3>
              <ul className="space-y-4">
                {footerLinks.company.map((link, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Product Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Produtos</h3>
              <ul className="space-y-4">
                {footerLinks.products.map((link, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-center md:text-left">
              <p>© {currentYear} Garantido. Todos os direitos reservados.</p>
            </div>
            
            <div className="text-gray-400 text-center md:text-right">
              <p>
                Criado com <em>
                  <a 
                    href="https://papum.ai" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary-400 hover:text-primary-300 transition-colors duration-300"
                  >
                    Papum
                  </a>
                </em>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}