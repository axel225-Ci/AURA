import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ReservationData, LightMode } from '../types';
import { Calendar, Clock, Users, Sparkles, CheckCircle2, Flame, MapPin, Heart, Wine } from 'lucide-react';
import { SteamCanvas } from './SteamCanvas';
import { useTheme } from '../context/ThemeContext';

interface TableReservationProps {
  lightMode: LightMode;
  setLightMode: (mode: LightMode) => void;
}

export const TableReservation: React.FC<TableReservationProps> = ({
  lightMode,
  setLightMode
}) => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const [formData, setFormData] = useState<ReservationData>({
    date: '2026-09-18',
    time: '20:15',
    guests: 2,
    tableType: 'alcove',
    name: 'Koffi Amon',
    email: 'koffi.amon@aura-abidjan.ci',
    phone: '+225 07 89 45 12 30',
    dietary: 'Sans arachide, préférence pour les accords poissons nobles d’Assinie',
    specialOccasion: 'Célébration d’exception'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setConfirmed(true);
    }, 1200);
  };

  const tableLocations = [
    { id: 'alcove', label: 'L’Alcôve Intime', desc: 'Ambiance feutrée, bougies naturelles' },
    { id: 'cuisine', label: 'Face à la Brigade', desc: 'Comptoir d’observation du chef' },
    { id: 'centrale', label: 'La Table d’Orgueil', desc: 'Au centre du théâtre architectural' },
    { id: 'jardin', label: 'Le Salon Botanique', desc: 'Vue sur patio intérieur illuminé' },
  ];

  return (
    <section id="reservation" className={`relative w-full py-28 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#f8f5ee] border-[#e2d7c7]' : 'bg-[#0b0a08] border-[#221c15]'
    }`}>
      {/* Lighting Scene Dimmer overlay based on selected light mode */}
      <div
        className={`pointer-events-none absolute inset-0 z-0 transition-all duration-1000 ${
          lightMode === 'crepuscule'
            ? 'bg-[radial-gradient(ellipse_at_50%_30%,rgba(200,90,23,0.14)_0%,rgba(11,10,8,0.98)_75%)]'
            : lightMode === 'nuit'
            ? 'bg-[radial-gradient(ellipse_at_50%_30%,rgba(212,175,55,0.12)_0%,rgba(8,7,6,0.99)_75%)]'
            : 'bg-[radial-gradient(ellipse_at_50%_30%,rgba(230,210,180,0.12)_0%,rgba(12,11,9,0.95)_75%)]'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        
        {/* Header & Theatrical Atmosphere Dimmer Switch */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] uppercase tracking-[0.25em] mb-3 ${
            isLight
              ? 'border-[#b38210]/40 bg-[#ffffff] text-[#b38210]'
              : 'border-[#d4af37]/30 bg-[#16130f] text-[#d4af37]'
          }`}>
            <Flame className="h-3 w-3" />
            <span>Mise en Scène « Table for Two »</span>
          </div>
          <h2 className={`font-serif text-3xl sm:text-5xl ${
            isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
          }`}>
            Réserver Votre Soirée au Théâtre
          </h2>
          <p className={`mt-3 text-sm font-light ${
            isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
          }`}>
            Une table unique vous attend. Ajustez la lumière de la salle pour ressentir l’ambiance de votre service.
          </p>

          {/* Real-time Light Atmosphere Switch */}
          <div className={`mt-6 inline-flex items-center gap-1.5 rounded-full border p-1 text-xs ${
            isLight ? 'border-[#e2d7c7] bg-[#ffffff]' : 'border-[#2b241c] bg-[#14120e]'
          }`}>
            {(['aube', 'crepuscule', 'nuit'] as LightMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setLightMode(mode)}
                className={`rounded-full px-3.5 py-1.5 capitalize text-[11px] transition-all duration-300 font-medium ${
                  lightMode === mode
                    ? isLight
                      ? 'bg-[#b38210] text-white shadow-sm'
                      : 'bg-[#d4af37] text-[#0b0a08] shadow-md'
                    : isLight
                    ? 'text-[#6e6254] hover:text-[#1d1814]'
                    : 'text-[#8c8273] hover:text-[#f4eee6]'
                }`}
              >
                {mode === 'aube' ? 'Aube Boréale' : mode === 'crepuscule' ? 'Crépuscule Doré' : 'Nuit Théâtrale'}
              </button>
            ))}
          </div>
        </div>

        {/* Central Card: Form or Confirmed "TABLE READY" Scene */}
        <div className={`relative rounded-3xl border p-6 sm:p-10 transition-all ${
          isLight
            ? 'border-[#e2d7c7] bg-[#ffffff] shadow-2xl'
            : 'border-[#332b21] bg-[#13110e]/90 backdrop-blur-xl shadow-[0_30px_90px_rgba(0,0,0,0.85)]'
        }`}>
          
          <AnimatePresence mode="wait">
            {!confirmed ? (
              <motion.div
                key="booking-flow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }}
              >
                {/* Step indicator tabs */}
                <div className={`flex items-center justify-between border-b pb-6 mb-8 ${
                  isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'
                }`}>
                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => setStep(1)}
                      className={`text-xs uppercase tracking-widest transition-colors ${
                        step === 1
                          ? isLight ? 'text-[#b38210] font-bold' : 'text-[#d4af37] font-semibold'
                          : isLight ? 'text-[#857868] hover:text-[#1d1814]' : 'text-[#6e6252] hover:text-[#b8afa3]'
                      }`}
                    >
                      1. Date & Convives
                    </button>
                    <span className={isLight ? 'text-[#d8ccbb]' : 'text-[#3a3227]'}>/</span>
                    <button
                      onClick={() => setStep(2)}
                      className={`text-xs uppercase tracking-widest transition-colors ${
                        step === 2
                          ? isLight ? 'text-[#b38210] font-bold' : 'text-[#d4af37] font-semibold'
                          : isLight ? 'text-[#857868] hover:text-[#1d1814]' : 'text-[#6e6252] hover:text-[#b8afa3]'
                      }`}
                    >
                      2. Choix de la Table
                    </button>
                    <span className={isLight ? 'text-[#d8ccbb]' : 'text-[#3a3227]'}>/</span>
                    <button
                      onClick={() => setStep(3)}
                      className={`text-xs uppercase tracking-widest transition-colors ${
                        step === 3
                          ? isLight ? 'text-[#b38210] font-bold' : 'text-[#d4af37] font-semibold'
                          : isLight ? 'text-[#857868] hover:text-[#1d1814]' : 'text-[#6e6252] hover:text-[#b8afa3]'
                      }`}
                    >
                      3. Coordonnées & Vœux
                    </button>
                  </div>
                  <span className={`hidden sm:inline font-serif italic text-xs ${
                    isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                  }`}>
                    Service Gastronomique 7 Temps
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* STEP 1: Date, Hour, Guests */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                      <div className="space-y-2">
                        <label className={`text-[11px] uppercase tracking-wider flex items-center gap-1.5 ${
                          isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                        }`}>
                          <Calendar className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                          <span>Date du Service</span>
                        </label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none transition-colors ${
                            isLight
                              ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                              : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                          }`}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className={`text-[11px] uppercase tracking-wider flex items-center gap-1.5 ${
                          isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                        }`}>
                          <Clock className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                          <span>Heure d’Arrivée</span>
                        </label>
                        <select
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none transition-colors ${
                            isLight
                              ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                              : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                          }`}
                        >
                          <option value="19:30">19:30 — Premier Coup de Feu</option>
                          <option value="20:15">20:15 — Heure d’Orgueil</option>
                          <option value="21:00">21:00 — Pleine Nocturne</option>
                          <option value="21:45">21:45 — Service Confidentiel</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className={`text-[11px] uppercase tracking-wider flex items-center gap-1.5 ${
                          isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                        }`}>
                          <Users className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                          <span>Nombre de Convives</span>
                        </label>
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                          className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none transition-colors ${
                            isLight
                              ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                              : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                          }`}
                        >
                          <option value={1}>1 Couvert — Expérience Solitaire</option>
                          <option value={2}>2 Couverts — Table for Two</option>
                          <option value={3}>3 Couverts — Cercle Épicurien</option>
                          <option value={4}>4 Couverts — Salon Privé</option>
                          <option value={6}>6 Couverts — Grande Table d'Hôte</option>
                        </select>
                      </div>

                      <div className="sm:col-span-3 pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className={`rounded-full px-7 py-3 text-xs uppercase tracking-widest font-semibold transition-all ${
                            isLight
                              ? 'bg-[#b38210] text-white hover:bg-[#8e670b]'
                              : 'bg-[#d4af37] text-[#0b0a08] hover:bg-white'
                          }`}
                        >
                          Continuer vers le Choix de la Table →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Spatial Table Location */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {tableLocations.map((loc) => {
                          const isSelected = formData.tableType === loc.id;
                          return (
                            <div
                              key={loc.id}
                              onClick={() => setFormData({ ...formData, tableType: loc.id as any })}
                              className={`cursor-pointer rounded-2xl border p-5 transition-all duration-300 ${
                                isSelected
                                  ? isLight
                                    ? 'border-[#b38210] bg-[#fffaf0] shadow-md ring-1 ring-[#b38210]/30'
                                    : 'border-[#d4af37] bg-[#1f1a14] shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                                  : isLight
                                  ? 'border-[#e2d7c7] bg-[#faf6ee] hover:border-[#b38210]/60'
                                  : 'border-[#2d251d] bg-[#16130f] hover:border-[#4d3e2e]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <h4 className={`font-serif text-lg ${
                                  isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                                }`}>{loc.label}</h4>
                                <div
                                  className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                                    isSelected
                                      ? isLight
                                        ? 'border-[#b38210] bg-[#b38210]'
                                        : 'border-[#d4af37] bg-[#d4af37]'
                                      : isLight ? 'border-[#cfc4b2]' : 'border-[#4a3f32]'
                                  }`}
                                >
                                  {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                                </div>
                              </div>
                              <p className={`text-xs mt-2 font-light ${
                                isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                              }`}>{loc.desc}</p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className={`text-xs uppercase tracking-wider ${
                            isLight ? 'text-[#6e6254] hover:text-[#1d1814]' : 'text-[#8c8273] hover:text-[#f4eee6]'
                          }`}
                        >
                          ← Retour
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className={`rounded-full px-7 py-3 text-xs uppercase tracking-widest font-semibold transition-all ${
                            isLight
                              ? 'bg-[#b38210] text-white hover:bg-[#8e670b]'
                              : 'bg-[#d4af37] text-[#0b0a08] hover:bg-white'
                          }`}
                        >
                          Finaliser les Coordonnées →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Contact Details & Occasion */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className={`text-[11px] uppercase tracking-wider ${
                            isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                          }`}>
                            Nom & Prénom
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none transition-colors ${
                              isLight
                                ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                                : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                            }`}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className={`text-[11px] uppercase tracking-wider ${
                            isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                          }`}>
                            Téléphone Confidentiel
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none transition-colors ${
                              isLight
                                ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                                : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className={`text-[11px] uppercase tracking-wider ${
                          isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                        }`}>
                          Adresse Électronique
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none transition-colors ${
                            isLight
                              ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                              : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                          }`}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className={`text-[11px] uppercase tracking-wider ${
                          isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
                        }`}>
                          Allergies, Régimes ou Vœux Œnologiques
                        </label>
                        <input
                          type="text"
                          value={formData.dietary}
                          onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
                          className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none transition-colors ${
                            isLight
                              ? 'border-[#d8ccbb] bg-[#fbf9f5] text-[#1d1814] focus:border-[#b38210]'
                              : 'border-[#332b21] bg-[#1a1713] text-[#f4eee6] focus:border-[#d4af37]'
                          }`}
                        />
                      </div>

                      <div className={`flex items-center justify-between pt-4 border-t ${
                        isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'
                      }`}>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className={`text-xs uppercase tracking-wider ${
                            isLight ? 'text-[#6e6254] hover:text-[#1d1814]' : 'text-[#8c8273] hover:text-[#f4eee6]'
                          }`}
                        >
                          ← Modifier la table
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`group relative inline-flex items-center gap-3 rounded-full border px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-bold shadow-xl transition-all ${
                            isLight
                              ? 'border-[#b38210] bg-[#b38210] text-white hover:bg-[#8e670b]'
                              : 'border-[#d4af37] bg-[#d4af37] text-[#0b0a08] hover:bg-white'
                          }`}
                        >
                          <span>{isSubmitting ? 'Chorégraphie en cours...' : 'Confirmer la Réservation'}</span>
                          <Sparkles className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                </form>
              </motion.div>
            ) : (
              /* THEATRICAL CONFIRMATION: "TABLE READY" */
              <motion.div
                key="table-ready-ceremony"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 text-center space-y-6"
              >
                {/* Luminous Bloom Icon */}
                <div className={`relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border shadow-xl ${
                  isLight
                    ? 'border-[#b38210] bg-[#fbf7ee] shadow-[0_0_30px_rgba(179,130,16,0.2)]'
                    : 'border-[#d4af37] bg-[#1c1813] shadow-[0_0_50px_rgba(212,175,55,0.4)]'
                }`}>
                  <div className="h-4 w-2 rounded-full bg-gradient-to-t from-[#c85a17] to-[#f59e0b] animate-warm-pulse" />
                  <div className="absolute inset-0 rounded-full border border-[#d4af37]/30 animate-ping opacity-30" />
                </div>

                <div className="space-y-2">
                  <span className={`text-xs uppercase tracking-[0.35em] font-semibold ${
                    isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                  }`}>
                    Votre Table Est Dressée
                  </span>
                  <h3 className={`font-serif text-3xl sm:text-4xl ${
                    isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                  }`}>
                    Table Ready, {formData.name}
                  </h3>
                  <p className={`text-xs font-light max-w-md mx-auto ${
                    isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
                  }`}>
                    Le Chef Kouassi Yao et la brigade vous attendent pour une partition inoubliable sur la Baie de Cocody.
                  </p>
                </div>

                {/* Theatrical Invitation Pass */}
                <div className={`mx-auto max-w-md rounded-2xl border p-6 text-left shadow-2xl relative overflow-hidden ${
                  isLight
                    ? 'border-[#e2d7c7] bg-[#faf6ef]'
                    : 'border-[#d4af37]/40 bg-[#16130f]'
                }`}>
                  <div className={`absolute top-0 right-0 p-4 opacity-10 font-serif text-6xl italic ${
                    isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                  }`}>
                    AURA
                  </div>
                  
                  <div className="space-y-3">
                    <div className={`flex justify-between items-baseline border-b pb-3 ${
                      isLight ? 'border-[#e2d7c7]' : 'border-[#2e261e]'
                    }`}>
                      <span className={`text-[10px] uppercase tracking-wider ${
                        isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                      }`}>Service</span>
                      <span className={`font-serif text-sm font-semibold ${
                        isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                      }`}>Dégustation 7 Temps</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className={`text-[10px] uppercase block ${
                          isLight ? 'text-[#857868]' : 'text-[#8c8273]'
                        }`}>Date & Heure</span>
                        <span className={`font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                          {formData.date} à {formData.time}
                        </span>
                      </div>
                      <div>
                        <span className={`text-[10px] uppercase block ${
                          isLight ? 'text-[#857868]' : 'text-[#8c8273]'
                        }`}>Convives & Table</span>
                        <span className={`font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                          {formData.guests} pers. ({formData.tableType})
                        </span>
                      </div>
                    </div>

                    <div className={`pt-2 border-t flex items-center justify-between text-[11px] ${
                      isLight ? 'border-[#e2d7c7] text-[#6e6254]' : 'border-[#2e261e] text-[#8c8273]'
                    }`}>
                      <span>Réf. Confidentielle : #AURA-2026-987</span>
                      <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Validée</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => {
                      setConfirmed(false);
                      setStep(1);
                    }}
                    className={`rounded-full border px-5 py-2 text-xs uppercase tracking-wider transition-colors ${
                      isLight
                        ? 'border-[#d8ccbb] text-[#6e6254] hover:border-[#b38210] hover:text-[#b38210]'
                        : 'border-[#382f24] text-[#b8afa3] hover:border-[#d4af37] hover:text-[#d4af37]'
                    }`}
                  >
                    Nouvelle Réservation
                  </button>
                  <a
                    href="#menu-editorial"
                    className={`rounded-full px-6 py-2 text-xs uppercase tracking-wider font-semibold transition-colors ${
                      isLight
                        ? 'bg-[#b38210] text-white hover:bg-[#8e670b]'
                        : 'bg-[#d4af37] text-[#0b0a08] hover:bg-white'
                    }`}
                  >
                    Consulter la Carte
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
