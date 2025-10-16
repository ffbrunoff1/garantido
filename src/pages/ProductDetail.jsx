import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Truck, Check, Star, Shield, Clock, Users, Play } from 'lucide-react'

export default function ProductDetail() {
  const { slug } = useParams()

  const products = {
    'caminhoes-grandes': {
      title: 'Caminhões Grandes',
      subtitle: 'Potência e Robustez para Grandes Desafios',
      description: 'Os caminhões grandes são essenciais para o transporte eficiente de cargas pesadas e volumosas, oferecendo robustez e confiabilidade para diversas aplicações. Com motores potentes e capacidade de carga superior, estes veículos são projetados para enfrentar longas distâncias e terrenos desafiadores.',
      fullDescription: 'Ideal para empresas de logística, construção e agricultura, os caminhões grandes garantem a entrega pontual de materiais e produtos, otimizando a operação e reduzindo custos com transporte. Além disso, a tecnologia embarcada nos caminhões grandes proporciona maior segurança e conforto para os motoristas, com sistemas de assistência à condução e conforto ergonômico.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_grande_1760637475879.png',
      features: [
        'Capacidade de carga de 10 a 40 toneladas',
        'Motores turbo diesel de alta performance',
        'Sistema de freios ABS e ESP',
        'Cabine com ar condicionado e suspensão pneumática',
        'Sistema de navegação GPS integrado',
        'Monitoramento de combustível em tempo real',
        'Manutenção preventiva programada',
        'Garantia estendida de 2 anos'
      ],
      benefits: [
        { icon: Shield, title: 'Segurança Máxima', description: 'Sistemas avançados de segurança ativa e passiva' },
        { icon: Clock, title: 'Eficiência Total', description: 'Otimização de rotas e consumo de combustível' },
        { icon: Users, title: 'Conforto do Motorista', description: 'Cabine ergonômica para longas jornadas' },
        { icon: Star, title: 'Tecnologia Avançada', description: 'Sistemas inteligentes de monitoramento' }
      ],
      applications: ['Transporte de containers', 'Cargas industriais', 'Materiais de construção', 'Produtos agrícolas'],
      color: 'from-blue-500 to-blue-600'
    },
    'caminhoes-pequenos': {
      title: 'Caminhões Pequenos',
      subtitle: 'Agilidade e Economia para o Dia a Dia',
      description: 'Os caminhões pequenos são ideais para quem busca praticidade e eficiência no transporte de cargas. Com dimensões compactas, esses veículos oferecem uma excelente manobrabilidade em áreas urbanas, além de facilitar o acesso a locais de difícil alcance.',
      fullDescription: 'São perfeitos para pequenos negócios que precisam realizar entregas rápidas ou transportar materiais de forma ágil. A versatilidade dos caminhões pequenos permite atender a diversas demandas, desde a movimentação de mercadorias em pequenas obras até o transporte de produtos em supermercados e lojas.',
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/caminhoes_pequenos_1760637475879.png',
      features: [
        'Capacidade de carga de 1 a 3 toneladas',
        'Motor econômico de baixo consumo',
        'Raio de giro reduzido para manobras',
        'Cabine compacta e funcional',
        'Sistema elétrico 12V simplificado',
        'Manutenção simplificada e econômica',
        'Seguro com valor reduzido',
        'Garantia de 1 ano ou 50.000 km'
      ],
      benefits: [
        { icon: Shield, title: 'Custo Reduzido', description: 'Menor investimento inicial e operacional' },
        { icon: Clock, title: 'Agilidade Urbana', description: 'Rapidez nas entregas e facilidade de estacionamento' },
        { icon: Users, title: 'Facilidade de Condução', description: 'Direção simples e intuitiva' },
        { icon: Star, title: 'Versatilidade', description: 'Adaptável a diversos tipos de carga' }
      ],
      applications: ['Entregas de última milha', 'Comércio local', 'Pequenas mudanças', 'Serviços urbanos'],
      color: 'from-green-500 to-green-600'
    }
  }

  const product = products[slug]

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Produto não encontrado</h1>
          <Link to="/produtos" className="btn-primary">
            Ver Todos os Produtos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-secondary-900 text-white">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
              >
                <Truck className="w-5 h-5 mr-2 text-primary-300" />
                <span className="text-sm font-medium">Produto Especializado</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                {product.title}
              </h1>
              
              <p className="text-2xl text-primary-200 mb-6 font-medium">
                {product.subtitle}
              </p>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    const element = document.getElementById('contato')
                    if (element) element.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="btn-primary bg-white text-primary-900 hover:bg-gray-100"
                >
                  Solicitar Orçamento
                </button>
                <Link
                  to="/produtos"
                  className="btn-secondary border-white/30 text-white hover:bg-white hover:text-primary-900"
                >
                  Ver Outros Produtos
                </Link>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-auto object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-20`}></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Características e
              <span className="gradient-text"> Especificações</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {product.fullDescription}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Características Técnicas
              </h3>
              <div className="space-y-4">
                {product.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-md border border-gray-100"
                  >
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Principais Benefícios
              </h3>
              <div className="space-y-6">
                {product.benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-start space-x-4 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl shadow-lg border border-gray-100"
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`w-12 h-12 rounded-full bg-gradient-to-r ${product.color} flex items-center justify-center flex-shrink-0`}
                      >
                        <IconComponent className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h4>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Aplicações Recomendadas
            </h2>
            <p className="text-xl text-gray-600">
              Principais usos e setores onde este produto se destaca
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.applications.map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-8 bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${product.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <Truck className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-lg font-bold text-gray-900">{app}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`text-center bg-gradient-to-br ${product.color} rounded-3xl p-12 text-white`}
          >
            <h2 className="text-4xl font-bold mb-6">
              Interessado neste produto?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Nossa equipe especializada está pronta para oferecer a melhor solução 
              para suas necessidades de transporte. Entre em contato e receba um orçamento personalizado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('contato')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary bg-white text-gray-900 hover:bg-gray-100"
              >
                Solicitar Orçamento
              </button>
              <Link
                to="/produtos"
                className="btn-secondary border-white/30 text-white hover:bg-white hover:text-gray-900"
              >
                Ver Outros Produtos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}