// Karakter evrim kontrolü hook'u
// Aşama atlandığında kutlama modal'ı için state tutar

import { useState, useEffect } from 'react';
import { useCharacterStore } from '../store/useCharacterStore';
import { EvolutionStage } from '../types/CharacterTypes';
import { evolutionMessage } from '../utils/evolutionEngine';

export function useCharacterEvolution() {
  const character = useCharacterStore((s) => s.character);
  const [showEvolutionModal, setShowEvolutionModal] = useState(false);
  const [evolutionStage, setEvolutionStage] = useState<EvolutionStage | null>(null);
  const [prevStage, setPrevStage] = useState<EvolutionStage | null>(null);

  useEffect(() => {
    if (!character) return;

    if (prevStage !== null && character.stage > prevStage) {
      // Evrim gerçekleşti!
      setEvolutionStage(character.stage);
      setShowEvolutionModal(true);
    }
    setPrevStage(character.stage);
  }, [character?.stage]);

  const dismissEvolutionModal = () => {
    setShowEvolutionModal(false);
    setEvolutionStage(null);
  };

  const evolutionCelebrationMessage =
    character && evolutionStage
      ? evolutionMessage(evolutionStage, character.name)
      : '';

  return {
    showEvolutionModal,
    evolutionStage,
    evolutionCelebrationMessage,
    dismissEvolutionModal,
  };
}
