import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Rocket, Users, LineChart } from 'lucide-react';

const services = [
  {
    icon: <Code2 size={32} />,
    title: 'Développement',
    description: 'Solutions sur mesure avec les dernières technologies',
  },
  {
    icon: <Rocket size={32} />,
    title: 'Innovation',
    description: 'Stratégies innovantes pour votre croissance',
  },
  {
    icon: <Users size={32} />,
    title: 'Consultation',
    description: 'Expertise et conseils personnalisés',
  },
  {
    icon: <LineChart size={32} />,
    title: 'Analytics',
    description: 'Analyses détaillées et insights stratégiques',
  },
];

const Projet = () => {
  return (
    <section className="py-16 sm:py-20 bg-white" id="projet">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Nos Services</h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Des solutions innovantes pour répondre à vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-purple-600 mb-4">{service.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projet;