"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

function Pages() {
  const landingPages = [
    {
      id: 1,
      title: "Mauro Barros",
      description: "Tatuador especializado em trabalhos personalizados",
      image:
        "https://res.cloudinary.com/pageja/image/upload/v1759800715/4_pesvlp.png",
      url: "https://estudiomaurobarros.vercel.app/",
      tags: ["Tatuagem", "Arte", "Estúdio"],
    },
    {
      id: 2,
      title: "Duh Black Tattoo",
      description: "Estúdio de tatuagem com designs criativos e modernos",
      image:
        "https://res.cloudinary.com/pageja/image/upload/v1759800709/3_skurea.png",
      url: "https://duhblacktattoo.vercel.app/",
      tags: ["Tatuagem", "Estúdio", "Design"],
    },
    {
      id: 3,
      title: "Nerd Print",
      description: "Loja online de produtos nerd e geek",
      image:
        "https://res.cloudinary.com/pageja/image/upload/v1759800708/1_asqpkd.png",
      url: "https://www.nerdprint.com.br/",
      tags: ["E-commerce", "Geek", "Produtos"],
    },
    {
      id: 4,
      title: "Sueli Nail Designer",
      description: "Designer de unhas com técnicas modernas e criativas",
      image:
        "https://res.cloudinary.com/pageja/image/upload/v1759800706/2_hnylcy.png",
      url: "https://suelinails.vercel.app/",
      tags: ["Beleza", "Unhas", "Design"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="min-h-screen bg-dark py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight md:leading-snug bg-gradient-to-r from-neonCyan via-neonBlue to-neonPurple bg-clip-text text-transparent">
            Landing Pages
          </h1>
          <h2 className="text-muted text-lg md:text-xl max-w-2xl mx-auto">
            Modelos otimizados para conversão, desenvolvidos com as mais
            recentes tecnologias web
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {landingPages.map((page) => (
            <motion.a
              key={page.id}
              href={page.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-midnight rounded-2xl overflow-hidden border border-neonBlue/20 hover:border-neonBlue/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
            >
              <div className="relative h-64 overflow-hidden bg-dark">
                <img
                  src={page.image || "/placeholder.svg"}
                  alt={page.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 bg-neonBlue/20 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                  <ExternalLink className="w-5 h-5 text-neonCyan" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-light mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-neonCyan group-hover:to-neonBlue group-hover:bg-clip-text transition-all duration-300">
                  {page.title}
                </h3>
                <p className="text-muted mb-4 leading-relaxed">
                  {page.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {page.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-neonBlue/10 text-neonCyan border border-neonBlue/20 group-hover:bg-neonBlue/20 group-hover:border-neonBlue/40 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-neonCyan via-neonBlue to-neonPurple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Pages;
