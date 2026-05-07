import { motion } from 'framer-motion';

// --- LES DONNÉES DE TES PROJETS ---
// C'est ici que tu pourras modifier tes projets plus tard !
const projectsData = [
  {
    id: 1,
    title: "Générateur de Menus QR",
    category: "Développement Web",
    description: "Une application permettant aux restaurants locaux de générer instantanément des menus numériques au format PDF accessibles par QR Code.",
    tech: ["React", "JavaScript", "Tailwind"],
  },
  {
    id: 2,
    title: "Bibliothèque Numérique",
    category: "Projet Académique",
    description: "Une plateforme perpétuelle d'archivage et de consultation de documents universitaires, assurant un accès pérenne aux ressources.",
    tech: ["HTML/CSS", "Python", "Base de données"],
  },
  {
    id: 3,
    title: "Identité Visuelle Canva",
    category: "Design Graphique",
    description: "Création de maquettes, logos et supports de communication visuelle percutants pour divers clients.",
    tech: ["Canva", "UI/UX Design"],
  }
];

// --- LE COMPOSANT PRINCIPAL ---
const Projects = () => {
  return (
    <section id="projets" className="py-24 bg-gray-950 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Titre de la section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Mes <span className="text-red-500">Réalisations</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Découvrez une sélection de mes derniers projets alliant code et design.
          </p>
        </div>

        {/* La Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} // L'animation se joue quand on scrolle dessus
              transition={{ duration: 0.5 }}
              className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden hover:border-red-500/50 transition-colors group"
            >
              {/* "Fausse" image du projet (Zone de couleur en attendant des vraies images) */}
              <div className="h-48 bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                <span className="text-4xl font-bold text-gray-600 group-hover:text-gray-500 transition-colors">
                  {project.title.substring(0, 2).toUpperCase()}
                </span>
              </div>
              
              {/* Contenu de la carte */}
              <div className="p-6">
                <span className="text-red-500 text-xs font-bold uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                {/* Badges des technos utilisées */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, index) => (
                    <span key={index} className="text-xs text-gray-300 bg-gray-800 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <button className="w-full py-2 bg-transparent border border-gray-700 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-semibold">
                  Voir les détails
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;