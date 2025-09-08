import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';
// import {image1} from '../../src/assets/nomimage'
const apropos = [
  {
    city: "Service professionnel et réactif",
    address: "Des agents formés et expérimentés assurent la sécurité de vos biens, locaux et événements, réduisant considérablement les risques d'incidents.",
    image: 'https://www.shutterstock.com/image-photo/smiling-businessman-shaking-client-hand-600nw-1903216777.jpg',
  },
  {
    city: 'Disponibilité 24/7',
    address: 'Une surveillance continue pour garantir une protection jour et nuit',
    image: 'https://plus.unsplash.com/premium_photo-1661772661721-b16346fe5b0f?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnVzaW5lc3N8ZW58MHx8MHx8fDA%3D',
  },
  {
    city: 'Interventions rapides',
    address: 'En cas d’incident, les agents formés réagissent efficacement pour minimiser les impacts.',
    image: 'https://plus.unsplash.com/premium_photo-1661963571550-8a06ba7ded7d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGQnZW50cmVwcmlzZXxlbnwwfHwwfHx8MA%3D%3D',
  },
];

const Apropos = () => {
  return (
    <section className="py-20 bg-gray-50" id="agencies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Avis Clients</h2>
          <p className="text-xl text-gray-600">
            Témoignages du client, études de cas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {apropos.map((apropos, index) => (
            <motion.div
              key={apropos.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="h-48 relative">
                <img
                  src={apropos.image}
                  alt={apropos.city}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-600 mb-4">
                  {apropos.city}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    {/* <MapPin className="w-5 h-5 mr-2 text-purple-600" /> */}
                    <span>{apropos.address}</span>
                  </div>
                  {/* <div className="flex items-center text-gray-600">
                    <Phone className="w-5 h-5 mr-2 text-purple-600" />
                    <span>{agency.phone}</span>
                  </div> */}
                  {/* <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-2 text-purple-600" />
                    <span>{agency.hours}</span>
                  </div> */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apropos;