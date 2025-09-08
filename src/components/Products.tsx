



// import {image1} from '../../src/assets/nomimage'

import { Mail, MapPinIcon, Phone } from "lucide-react";

const Agencies = () => {
  return (
    <section className="py-0 bg-green-900 text-white" id="agencies">
      <div className="container mx-auto px-6">
        {/* Header */}
        <h1 className="py-5 text-4xl font-bold text-center mb-10">Nous Contacter</h1>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Address */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-800 p-4 rounded-full mb-4">
              <MapPinIcon size={28}/>
            </div>
            <h3 className="text-xl font-semibold mb-2">Adresse</h3>
            <p className="text-gray-400 text-center">
              Mandroseza
            </p>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-800 p-4 rounded-full mb-4">
            <Phone />
            </div>
            <h3 className="text-xl font-semibold mb-2">Téléphone</h3>
            <p className="text-gray-400 text-center">#</p>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-800 p-4 rounded-full mb-4">
            <Mail />
            </div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-400 text-center">#</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Agence Sécurité. Tous droits réservés.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Agencies;

