import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Truck, Check, Star, Play } from 'lucide-react'

export default function Products() {
  const products = [
    {
      id: 'caminhoes-grandes',
      title: 'Caminhões Grandes',
      description: 'Soluções robustas para transporte de cargas pesadas e volumosas em longas distâncias.',
      fullDescription: 'Os caminhões grandes são essenciais para o transporte eficiente de cargas pesadas e volumosas, oferecendo robustez e confiabilidade para diversas aplicações. Com motores potentes e capacidade de carga superior, estes veículos são projetados para enfrentar longas distâncias e terrenos desafiadores.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_grande_1760637475879.png',
      features: [
        'Capacidade de carga superior',
        'Motores potentes e eficientes',
        'Tecnologia embarcada avançada',
        'Ideal para longas distâncias',
        'Sistema de assistência à condução',
        'Conforto ergonômico para motoristas'
      ],
      applications: ['Logística', 'Construção', 'Agricultura', 'Transporte Industrial'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'caminhoes-pequenos',
      title: 'Caminhões Pequenos',
      description: 'Ideais para entregas urbanas e transporte ágil com excelente manobrabilidade.',
      fullDescription: 'Os caminhões pequenos são ideais para quem busca praticidade e eficiência no transporte de cargas. Com dimensões compactas, esses veículos oferecem uma excelente manobrabilidade em áreas urbanas, além de facilitar o acesso a locais de difícil alcance.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_pequenos_1760637475879.png',
      features: [
        'Excelente manobrabilidade urbana',
        'Economia de combustível',
        'Custos operacionais reduzidos',
        'Capacidade de 1 a 3 toneladas',
        'Acesso a locais restritos',
        'Custo-benefício incomparável'
      ],
      applications: ['Entregas urbanas', 'Pequenas obras', 'Supermercados', 'Comércio local'],
      color: 'from-green-500 to-green-600'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-secondary-900 text-white">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
            >
              <Truck className="w-5 h-5 mr-2 text-primary-300" />
              <span className="text-sm font-medium">Nossos Produtos</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Soluções Completas em
              <span className="gradient-text bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent block">
                Transporte Rodoviário
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Descubra nossa linha completa de caminhões, desde modelos compactos para entregas 
              urbanas até veículos de grande porte para cargas pesadas e longas distâncias.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-12">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden card-hover"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-20`}></div>
                  
                  {/* Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, type: 'spring' }}
                    viewport={{ once: true }}
                    className="absolute top-4 right-4 px-4 py-2 bg-white rounded-full shadow-lg"
                  >
                    <span className={`text-sm font-bold bg-gradient-to-r ${product.color} bg-clip-text text-transparent`}>
                      Especialidade
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <Truck className={`w-6 h-6 bg-gradient-to-r ${product.color} bg-clip-text text-transparent`} />
                    <h2 className="text-2xl font-bold text-gray-900">{product.title}</h2>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                  
                  <p className="text-gray-700 mb-8 leading-relaxed">{product.fullDescription}</p>

                  {/* Features */}
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Características Principais:</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {product.features.map((feature, featureIndex) => (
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
                  </div>

                  {/* Applications */}
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Aplicações:</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app, appIndex) => (
                        <motion.span
                          key={appIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8 + appIndex * 0.1 }}
                          viewport={{ once: true }}
                          className={`px-3 py-1 bg-gradient-to-r ${product.color} text-white text-sm rounded-full font-medium`}
                        >
                          {app}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-2 mb-8"
                  >
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 font-medium">Avaliação: 5.0/5.0</span>
                  </motion.div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to={`/produto/${product.id}`}
                      className={`flex-1 inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r ${product.color} text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 group`}
                    >
                      Ver Detalhes
                      <Play className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      onClick={() => {
                        const element = document.getElementById('contato')
                        if (element) element.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold transition-all duration-300 hover:border-primary-500 hover:text-primary-600 hover:shadow-lg hover:scale-105"
                    >
                      Solicitar Orçamento
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 text-center bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Precisa de uma Solução Personalizada?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Nossa equipe especializada pode ajudar você a encontrar a solução ideal 
              para suas necessidades específicas de transporte.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('contato')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary"
              >
                Falar com Especialista
              </button>
              <Link
                to="/#sobre"
                onClick={() => {
                  const element = document.getElementById('sobre')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-secondary"
              >
                Conhecer a Empresa
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}