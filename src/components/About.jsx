import React from 'react'
import { motion } from 'framer-motion'
import { Truck, Shield, Users, Star, Clock, Check } from 'lucide-react'

export default function About() {
  const stats = [
    { number: '15+', label: 'Anos de Experiência', icon: Clock },
    { number: '1000+', label: 'Clientes Satisfeitos', icon: Users },
    { number: '500+', label: 'Projetos Entregues', icon: Check },
    { number: '99%', label: 'Taxa de Satisfação', icon: Star }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Confiabilidade',
      description: 'Garantimos a qualidade e segurança em todos os nossos serviços de transporte rodoviário.'
    },
    {
      icon: Star,
      title: 'Excelência',
      description: 'Buscamos sempre a perfeição em cada projeto, superando as expectativas dos clientes.'
    },
    {
      icon: Users,
      title: 'Compromisso',
      description: 'Nossa equipe está comprometida em oferecer as melhores soluções para seu negócio.'
    },
    {
      icon: Truck,
      title: 'Inovação',
      description: 'Utilizamos tecnologia de ponta e frota moderna para garantir eficiência máxima.'
    }
  ]

  return (
    <section id="sobre" className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
            Sobre a Garantido
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Especialistas em 
            <span className="gradient-text"> Transporte Rodoviário</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Com mais de uma década de experiência no mercado, somos referência em soluções 
            de transporte com caminhões grandes e pequenos para rodovias.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100 card-hover"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-primary-600 mb-2"
                >
                  {stat.number}
                </motion.h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Nossa História e Missão
            </h3>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                A <strong className="text-primary-600">Garantido</strong> nasceu da necessidade 
                de oferecer soluções confiáveis e eficientes no transporte rodoviário. Nossa 
                especialidade em caminhões grandes e pequenos nos permite atender desde pequenas 
                entregas urbanas até grandes cargas de longa distância.
              </p>
              <p>
                Com uma frota moderna e equipe especializada, garantimos que cada projeto seja 
                executado com excelência, cumprindo prazos e superando expectativas. Nossa missão 
                é ser o parceiro estratégico ideal para empresas que buscam qualidade e 
                confiabilidade no transporte.
              </p>
              <p>
                Investimos constantemente em tecnologia e capacitação, mantendo-nos sempre à 
                frente das demandas do mercado e oferecendo soluções inovadoras para nossos clientes.
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_grande_1760637475879.png"
                alt="Caminhões Garantido"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent"></div>
            </motion.div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-gray-100"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Garantia Total</p>
                  <p className="text-sm text-gray-600">Em todos os serviços</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Nossos Valores</h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Os princípios que guiam nosso trabalho e garantem a excelência em cada projeto.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="text-center p-8 bg-white rounded-xl shadow-lg border border-gray-100 card-hover"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}