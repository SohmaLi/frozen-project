import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useGameStore = defineStore("game", () => {
  const isInCombat = ref(false);
  const isLoading = ref(false);
  const currentEnemy = ref(null);
  const combatHistory = ref([]);

  const playerStats = ref({
    health: 100,
    maxHealth: 120,
    rage: 65,
    maxRage: 110,
    damage: { min: 6, max: 13 },
    armour: 8,
    speed: 3,
    food: 62,
    maxFood: 100,
    water: 36,
    maxWater: 100,
    level: 9,
  });

  const gameTime = ref({
    hours: 0,
    minutes: 24,
    seconds: 42,
  });

  const currentLevel = ref(9);
  const currentWeight = ref(30.1);
  const maxWeight = ref(70.0);
  const gold = ref(1708);

  const startCombat = (enemy) => {
    isLoading.value = true;
    currentEnemy.value = enemy;

    setTimeout(() => {
      isLoading.value = false;
      isInCombat.value = true;
    }, 1500);
  };

  const endCombat = (victory = false) => {
    isInCombat.value = false;
    currentEnemy.value = null;

    if (victory) {
      const goldReward = Math.floor(Math.random() * 50) + 20;
      gold.value += goldReward;
    }
  };

  const updatePlayerHealth = (amount) => {
    playerStats.value.health = Math.max(
      0,
      Math.min(playerStats.value.maxHealth, playerStats.value.health + amount)
    );
  };

  const updatePlayerRage = (amount) => {
    playerStats.value.rage = Math.max(
      0,
      Math.min(playerStats.value.maxRage, playerStats.value.rage + amount)
    );
  };

  const updateGameTime = () => {
    gameTime.value.seconds++;
    if (gameTime.value.seconds >= 60) {
      gameTime.value.seconds = 0;
      gameTime.value.minutes++;
      if (gameTime.value.minutes >= 60) {
        gameTime.value.minutes = 0;
        gameTime.value.hours++;
      }
    }
  };

  const formattedGameTime = computed(() => {
    const h = String(gameTime.value.hours).padStart(2, "0");
    const m = String(gameTime.value.minutes).padStart(2, "0");
    const s = String(gameTime.value.seconds).padStart(2, "0");
    return `${h}:${m}:${s}`;
  });

  return {
    isInCombat,
    isLoading,
    currentEnemy,
    combatHistory,
    playerStats,
    gameTime,
    formattedGameTime,
    currentLevel,
    currentWeight,
    maxWeight,
    gold,
    startCombat,
    endCombat,
    updatePlayerHealth,
    updatePlayerRage,
    updateGameTime,
  };
});
