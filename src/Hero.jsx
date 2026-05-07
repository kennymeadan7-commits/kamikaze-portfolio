import { motion } from 'framer-motion';

const Hero = () => {
  const skills = ["HTML", "CSS", "JavaScript", "Python", "Canva"];

  return (
    <section className="min-h-screen bg-gray-950 flex flex-col justify-center items-center px-6 text-center">
      
      {/* Animation du titre principal */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
          Bienvenue chez <span className="text-red-500">Kamikaze Prod</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Développeur et Créatif. Je transforme vos idées en expériences digitales performantes et visuellement percutantes.
        </p>
      </motion.div>

      {/* Animation des badges de compétences */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-10 flex flex-wrap justify-center gap-3"
      >
        {skills.map((skill, index) => (
          <span 
            key={index} 
            className="px-4 py-2 bg-gray-800 text-gray-200 text-sm font-semibold rounded-full border border-gray-700 hover:border-red-500 transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </motion.div>

      {/* Boutons d'action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-12 flex flex-col sm:flex-row gap-4"
      >
        <button className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-transform hover:scale-105">
          Voir mes projets
        </button>
        <button className="px-8 py-3 bg-transparent text-white font-bold rounded-lg border border-gray-600 hover:border-white transition-colors">
          Me contacter
        </button>
      </motion.div>

    </section>
  );
};

export default Hero;