import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-950 px-6 border-t border-gray-900">
      <div className="max-w-3xl mx-auto">
        
        {/* En-tête de la section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Me <span className="text-red-500">Contacter</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Un projet en tête ? N'hésitez pas à m'envoyer un message. Je vous répondrai très vite !
          </p>
        </motion.div>

        {/* Le Formulaire */}
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
          // Empêche la page de se recharger quand on clique sur Envoyer
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Champ Nom */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Nom</label>
              <input 
                type="text" 
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                placeholder="Votre nom"
              />
            </div>
            
            {/* Champ Email */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                placeholder="votre@email.com"
              />
            </div>
          </div>

          {/* Champ Message */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
            <textarea 
              rows="5"
              className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors resize-none"
              placeholder="Comment puis-je vous aider ?"
            ></textarea>
          </div>

          {/* Bouton d'envoi */}
          <button 
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-transform hover:scale-[1.02] active:scale-95"
          >
            Envoyer le message
          </button>
        </motion.form>

      </div>
    </section>
  );
};

export default Contact;