/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LightMode, Dish } from './types';
import { SIGNATURE_DISHES } from './data/restaurantData';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Navigation } from './components/Navigation';
import { HeroTableSetting } from './components/HeroTableSetting';
import { ChefKnifeTransition } from './components/ChefKnifeTransition';
import { OrbitalDishMenu } from './components/OrbitalDishMenu';
import { DishAssembly } from './components/DishAssembly';
import { IngredientConstellation } from './components/IngredientConstellation';
import { EditorialMenu } from './components/EditorialMenu';
import { KitchenToTableActs } from './components/KitchenToTableActs';
import { ChefSection } from './components/ChefSection';
import { ExperiencesBento } from './components/ExperiencesBento';
import { TableReservation } from './components/TableReservation';
import { EditorialGallery } from './components/EditorialGallery';
import { SensoryFooter } from './components/SensoryFooter';
import { HeatWaveFilter } from './components/HeatWaveFilter';
import { Sparkles } from 'lucide-react';
import { TheatricalCurtainOnboarding } from './components/TheatricalCurtainOnboarding';
import { AmbientAudioProvider } from './context/AmbientAudioContext';

function AppContent() {
  const { resolvedTheme } = useTheme();
  const [lightMode, setLightMode] = useState<LightMode>('nuit');
  const [constellationDish, setConstellationDish] = useState<Dish>(SIGNATURE_DISHES[0]);

  // Theatrical Curtain Onboarding State (automatically opens on load)
  const [curtainOpen, setCurtainOpen] = useState<boolean>(false);

  const handleOpenCurtain = () => {
    setCurtainOpen(true);
  };

  const handleReplayCurtain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurtainOpen(false);
  };

  const handleNavigateToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDishForConstellation = (dish: Dish) => {
    setConstellationDish(dish);
    handleNavigateToSection('ingredient-constellation');
  };

  const isLight = resolvedTheme === 'light';

  return (
    <div
      className={`relative min-h-screen w-full font-sans transition-colors duration-500 ${
        isLight
          ? 'bg-[#fbf8f2] text-[#1d1814] selection:bg-[#b38210]/20 selection:text-[#1d1814]'
          : 'bg-[#0b0a08] text-[#f4eee6] selection:bg-[#d4af37]/30 selection:text-[#fff8e7]'
      }`}
    >
      {/* Theatrical Velvet Curtain Onboarding Reveal */}
      <TheatricalCurtainOnboarding
        isOpen={curtainOpen}
        onOpenCurtain={handleOpenCurtain}
      />

      {/* Hidden Heat Wave SVG Filter */}
      <HeatWaveFilter />

      {/* Floating Haute Gastronomie Navigation */}
      <Navigation
        lightMode={lightMode}
        setLightMode={setLightMode}
        onNavigateToSection={handleNavigateToSection}
        onReplayCurtain={handleReplayCurtain}
      />

      {/* Main Theatrical Stage */}
      <main className="relative z-10 w-full overflow-hidden">
        
        {/* MOMENT 1: "THE TABLE IS SET" Hero Scene */}
        <HeroTableSetting
          lightMode={lightMode}
          onNavigateToSection={handleNavigateToSection}
        />

        {/* MOMENT 2: Editorial Knife Slash Transition */}
        <div className="max-w-4xl mx-auto px-4">
          <ChefKnifeTransition label="Découpe du Chef & Rupture Sensorielle" />
        </div>

        {/* MOMENT 3: Orbital Dish Swap & Aroma Focus-Pull */}
        <OrbitalDishMenu
          onSelectDishForConstellation={handleSelectDishForConstellation}
        />

        {/* MOMENT 4: Interactive Dish Plating Assembly Workshop */}
        <DishAssembly />

        {/* MOMENT 5: Celestial Ingredient Constellation */}
        <IngredientConstellation
          selectedDish={constellationDish}
        />

        {/* MOMENT 6: The 5-Universe Editorial Menu & Dual-Pane Plating */}
        <EditorialMenu />

        {/* MOMENT 7: 5-Act Narrative: "From Kitchen to Table" */}
        <KitchenToTableActs />

        {/* MOMENT 8: Chef Kouassi Yao & Animated SVG Signature */}
        <ChefSection />

        {/* MOMENT 9: Interactive Expanding Bento Spaces */}
        <ExperiencesBento />

        {/* MOMENT 10: Editorial Gallery (High Photography Depth) */}
        <EditorialGallery />

        {/* MOMENT 11: "Table for Two" Interactive Reservation & "Table Ready" Reveal */}
        <TableReservation
          lightMode={lightMode}
          setLightMode={setLightMode}
        />
      </main>

      {/* Sensory Footer */}
      <SensoryFooter />

      {/* Floating Theatrical Curtain Replay Trigger */}
      {curtainOpen && (
        <button
          onClick={handleReplayCurtain}
          className={`fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-wider backdrop-blur-md shadow-lg transition-all duration-300 ${
            isLight
              ? 'border-[#d8ccbb] bg-[#ffffff]/90 text-[#6e6254] hover:text-[#b38210] hover:border-[#b38210]'
              : 'border-[#332b21] bg-[#14120e]/90 text-[#b8afa3] hover:text-[#f5d77f] hover:border-[#d4af37]'
          }`}
          title="Rejouer le lever de rideau théâtral"
        >
          <Sparkles className="h-3 w-3 text-[#d4af37]" />
          <span className="hidden sm:inline font-medium">Lever de Rideau</span>
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AmbientAudioProvider>
        <AppContent />
      </AmbientAudioProvider>
    </ThemeProvider>
  );
}
