import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, X, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  span: string;
  aspect: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Le Chef Kouassi Yao & La Brigade au Passe',
    category: 'Cuisine d’Élite',
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=1200&q=85',
    span: 'md:col-span-8 md:row-span-2',
    aspect: 'aspect-[16/10]',
    caption: 'Concentration absolue au passe-plat cuivré, sous la devise d’excellence Union, Discipline, Travail.'
  },
  {
    id: 'gal-2',
    title: 'La Braise d’Ébène & Réduction d’Akpi',
    category: 'Feu & Alchimie',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-4 md:row-span-1',
    aspect: 'aspect-square',
    caption: 'Concentration sirupeuse de bisque après 18 heures d’infusion lente sur braises sacrées.'
  },
  {
    id: 'gal-3',
    title: 'Le Sommelier Bakary Touré & Les Nectars',
    category: 'Sommellerie Africaine',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-4 md:row-span-1',
    aspect: 'aspect-square',
    caption: 'Carafage minutieux des grands flacons d’Afrique du Sud et des distillats de sève de rônier.'
  },
  {
    id: 'gal-4',
    title: 'La Joie de la Création & Rigueur',
    category: 'Maîtrise Culinaire',
    image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=800&q=80',
    span: 'md:col-span-4 md:row-span-1',
    aspect: 'aspect-square',
    caption: 'La discipline d’une équipe passionnée qui élève chaque ingrédient au rang d’œuvre d’art.'
  },
  {
    id: 'gal-5',
    title: 'Akwaba à la Table des Convives d’Abidjan',
    category: 'Hospitalité & Célébration',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
    span: 'md:col-span-8 md:row-span-1',
    aspect: 'aspect-[21/9]',
    caption: 'Lumières tamisées sur la Baie de Cocody : convives partageant l’émotion d’une dégustation mémorable.'
  }
];

export const EditorialGallery: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  return (
    <section id="galerie" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#f7f2e8] border-[#e2d7c7]' : 'bg-[#0b0a08] border-[#1a1612]'
    }`}>
      <div className="relative z-10 mx-auto max-w-6xl">
        
        {/* Title */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-8 mb-12 ${
          isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'
        }`}>
          <div>
            <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${
              isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
            }`}>
              Scénographie Vivante
            </span>
            <h2 className={`font-serif text-3xl sm:text-5xl mt-2 ${
              isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
            }`}>
              L’Anthologie en Images
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-light leading-relaxed ${
            isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
          }`}>
            Fragments d’émotions captés entre le feu des fourneaux de Cocody et le sourire des convives.
            Cliquez sur un instant pour le contempler en haute résolution.
          </p>
        </div>

        {/* Dynamic Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedPhoto(item)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border ${item.span} ${
                isLight ? 'border-[#e2d7c7] bg-[#ffffff] shadow-md' : 'border-[#2d251d] bg-[#12100d]'
              }`}
            >
              <div className={`relative h-full w-full ${item.aspect}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl text-white mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                  
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-[#d4af37]">
                    <Eye className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal with Sensual Inspection */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-4xl w-full rounded-2xl border p-4 sm:p-6 overflow-hidden shadow-2xl ${
                isLight ? 'border-[#d8ccbb] bg-[#ffffff]' : 'border-[#3d3326] bg-[#14120e]'
              }`}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:text-[#d4af37]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-black/10">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className={`mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t pt-4 ${
                isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'
              }`}>
                <div>
                  <span className={`text-[10px] uppercase tracking-widest font-semibold ${
                    isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                  }`}>
                    {selectedPhoto.category}
                  </span>
                  <h3 className={`font-serif text-xl ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                    {selectedPhoto.title}
                  </h3>
                  <p className={`text-xs mt-1 font-light ${isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'}`}>
                    {selectedPhoto.caption}
                  </p>
                </div>
                <span className={`font-serif italic text-xs ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]/80'}`}>
                  Archives Visuelles AURA Abidjan — Côte d’Ivoire
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
