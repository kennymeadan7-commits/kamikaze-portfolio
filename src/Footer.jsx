import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-900 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Identité */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black text-white tracking-tighter">
            KAMIKAZE PROD <span className="text-red-500">.</span>
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Développement & Design créatif.
          </p>
        </div>

        {/* Liens de réseaux / Plateformes */}
        <div className="flex gap-6 text-gray-400">
          <a href="#" className="hover:text-white transition-colors text-sm">GitHub</a>
          <a href="#" className="hover:text-blue-500 transition-colors text-sm">LinkedIn</a>
          <a href="#" className="hover:text-green-500 transition-colors text-sm">Fiverr</a>
          <a href="#" className="hover:text-red-500 transition-colors text-sm">Upwork</a>
        </div>

        {/* Copyright */}
        <div className="text-gray-600 text-xs font-medium">
          © {currentYear} Kamikaze Prod. Tous droits réservés.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;