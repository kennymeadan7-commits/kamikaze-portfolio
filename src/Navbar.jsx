import { motion } from 'framer-motion';

const Navbar = () => {
  const links = ["Accueil", "Compétences", "Projets", "Contact"];

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo Kamikaze Prod */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black text-white tracking-tighter"
        >
          KAMIKAZE PROD <span className="text-red-500">.</span>
        </motion.div>

        {/* Liens de navigation */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex gap-8 text-sm font-medium text-gray-300"
        >
          {links.map((link, index) => (
            <a 
              key={index} 
              href={`#${link.toLowerCase()}`} 
              className="hover:text-red-500 transition-colors cursor-pointer"
            >
              {link}
            </a>
          ))}
        </motion.div>

        {/* Bouton d'action rapide */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <button className="hidden md:block px-5 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-bold rounded-md transition-colors border border-gray-700">
            Discutons !
          </button>
        </motion.div>
        
      </div>
    </nav>
  );
};

export default Navbar;