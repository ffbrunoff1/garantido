import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Truck, Shield, Clock, Star, Check, Play } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Truck,
      title: 'Caminhões Grandes',
      description: 'Soluções robustas para transporte de cargas pesadas e volumosas em longas distâncias.',
      features: ['Capacidade superior', 'Longa distância', 'Cargas pesadas', 'Tecnologia avançada'],
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_grande_1760637475879.png',
      link: '/produto/caminhoes-grandes',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Truck,
      title: 'Caminhões Pequenos',
      description: 'Ideais para entregas urbanas e transporte ágil com excelente manobrabilidade.',
      features: ['Economia de combustível', 'Agilidade urbana', 'Custo-benefício', 'Versatilidade'],
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_pequenos_1760637475879.png',
      link: '/produto/caminhoes-pequenos',
      color: 'from-green-500 to-green-600'
    }
  ]

  const benefits = [
    { icon: Shield, title: 'Garantia Total', description: 'Cobertura completa em todos os serviços' },
    { icon: Clock, title: 'Entrega Pontual', description: 'Cumprimento rigoroso de prazos' },
    { icon: Star, title: 'Qualidade Premium', description: 'Padrão de excelência em cada projeto' },
    { icon: Check, title: 'Suporte 24/7', description: 'Atendimento disponível a qualquer hora' }
  ]

  return (
    <section id="servicos" className="section-padding bg-white">
      <div className="container-responsive">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4"
          >
            Nossos Serviços
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Soluções Completas em
            <span className="gradient-text"> Transporte</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Oferecemos uma gama completa de serviços especializados em transporte rodoviário, 
            com caminhões adequados para cada necessidade do seu negócio.
          </p>
        </motion.div>

        {/* Main Services */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden card-hover"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20`}></div>
                  
                  {/* Floating Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, type: 'spring' }}
                    viewport={{ once: true }}
                    className="absolute top-4 right-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
                  >
                    <IconComponent className={`w-8 h-8 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + featureIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-2"
                      >
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    to={service.link}
                    className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${service.color} text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 group`}
                  >
                    Saiba Mais
                    <Play className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Por Que Escolher a Garantido?
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Oferecemos vantagens exclusivas que fazem a diferença no seu negócio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </motion.div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <h4 className="text-2xl font-bold text-gray-900 mb-4">
              Pronto para começar seu projeto?
            </h4>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar a transformar 
              suas necessidades de transporte em soluções eficientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/produtos"
                className="btn-primary"
              >
                Ver Todos os Produtos
              </Link>
              <button
                onClick={() => {
                  const element = document.getElementById('contato')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-secondary"
              >
                Solicitar Orçamento
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}