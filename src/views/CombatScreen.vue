<template>
    <div class="combat-screen">
        <div v-if="gameStore.isLoading" class="loading-overlay">
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <h2>Entering Combat...</h2>
                <p>Preparing for battle</p>
            </div>
        </div>

        <div v-else class="combat-layout">
            <!-- Player Status Panel - Left -->
            <el-card class="player-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>Player Status</span>
                    </div>
                </template>
                <div class="combat-status">
                    <div class="character-avatar">
                        <div class="avatar-image">
                            <i class="fas fa-user-circle"></i>
                            <span class="avatar-number">8</span>
                        </div>
                    </div>

                    <div class="status-bars">
                        <div class="status-bar-item">
                            <div class="bar-label">
                                <span>Health</span>
                                <span class="bar-value">{{ playerStats.health }}/{{ playerStats.maxHealth }}</span>
                            </div>
                            <el-progress :percentage="(playerStats.health / playerStats.maxHealth) * 100"
                                :color="'#dc3545'" :stroke-width="20" :show-text="false" />
                        </div>

                        <div class="status-bar-item">
                            <div class="bar-label">
                                <span>Rage</span>
                                <span class="bar-value">{{ playerStats.rage }}/{{ playerStats.maxRage }}</span>
                            </div>
                            <el-progress :percentage="(playerStats.rage / playerStats.maxRage) * 100" :color="'#6f42c1'"
                                :stroke-width="20" :show-text="false" />
                        </div>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-label">Damage</span>
                            <span class="stat-value">{{ playerStats.damage.min }}-{{ playerStats.damage.max }}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Armour</span>
                            <span class="stat-value">{{ playerStats.armour }}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Speed</span>
                            <span class="stat-value">{{ playerStats.speed }}</span>
                        </div>
                    </div>
                </div>
            </el-card>

            <!-- Combat Arena - Center -->
            <el-card class="combat-arena" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>Combat Arena</span>
                        <div class="turn-indicator-header"
                            :class="{ 'player-turn': isPlayerTurn, 'enemy-turn': !isPlayerTurn }">
                            <div v-if="isPlayerTurn" class="turn-message">
                                <i class="fas fa-user"></i> Your Turn
                            </div>
                            <div v-else class="turn-message">
                                <i class="fas fa-skull"></i> Enemy Turn
                            </div>
                        </div>
                    </div>
                </template>
                <div class="arena-content">
                    <div class="combat-area" ref="combatArea">
                        <div class="player-side">
                            <div class="combat-character player-character"
                                :class="{ 'attacking': isPlayerAttacking, 'hit': isPlayerHit, 'defending': isDefending }">
                                <i class="fas fa-user-circle"></i>
                                <div class="character-name">Player</div>
                                <div v-if="playerStatusEffect" class="status-effect" :class="playerStatusEffect.type">
                                    {{ playerStatusEffect.text }}
                                </div>
                            </div>
                        </div>

                        <div class="vs-divider">
                            <span>VS</span>
                        </div>

                        <div class="enemy-side">
                            <div class="combat-character enemy-character"
                                :class="{ 'attacking': isEnemyAttacking, 'hit': isEnemyHit }">
                                <i class="fas fa-skull"></i>
                                <div class="character-name">{{ currentEnemy?.name || 'Enemy' }}</div>
                                <div v-if="enemyStatusEffect" class="status-effect" :class="enemyStatusEffect.type">
                                    {{ enemyStatusEffect.text }}
                                </div>
                            </div>
                        </div>

                        <!-- Floating Damage Numbers -->
                        <div v-for="(damage, index) in floatingDamage" :key="index" class="damage-number"
                            :class="damage.type" :style="damage.style">
                            {{ damage.text }}
                        </div>
                    </div>

                    <div class="combat-log-wrapper">
                        <div class="combat-log">
                            <div class="turn-indicator-log"
                                :class="{ 'player-turn': isPlayerTurn, 'enemy-turn': !isPlayerTurn }">
                                <div v-if="isPlayerTurn" class="turn-message">
                                    <i class="fas fa-user"></i> Your Turn
                                </div>
                                <div v-else class="turn-message">
                                    <i class="fas fa-skull"></i> Enemy Turn
                                </div>
                            </div>
                            <div v-for="(log, index) in combatLog" :key="index" class="log-entry" :class="log.type">
                                {{ log.message }}
                            </div>
                        </div>
                    </div>
                </div>
            </el-card>

            <!-- Enemy Status Panel - Right -->
            <el-card class="enemy-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>Enemy Status</span>
                    </div>
                </template>
                <div class="combat-status" v-if="currentEnemy">
                    <div class="character-avatar">
                        <div class="avatar-image enemy-avatar">
                            <i class="fas fa-skull"></i>
                        </div>
                    </div>

                    <div class="enemy-info">
                        <h3>{{ currentEnemy.name }}</h3>
                    </div>

                    <div class="status-bars">
                        <div class="status-bar-item">
                            <div class="bar-label">
                                <span>Health</span>
                                <span class="bar-value">{{ enemyHealth }}/{{ currentEnemy.maxHealth }}</span>
                            </div>
                            <el-progress :percentage="(enemyHealth / currentEnemy.maxHealth) * 100" :color="'#dc3545'"
                                :stroke-width="20" :show-text="false" />
                        </div>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-label">Damage</span>
                            <span class="stat-value">{{ currentEnemy.damage.min }}-{{ currentEnemy.damage.max }}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Armour</span>
                            <span class="stat-value">{{ currentEnemy.armour }}</span>
                        </div>
                    </div>
                </div>
            </el-card>

            <!-- Action Bar - Bottom -->
            <div class="combat-action-bar">
                <!-- Items Section (6 slots) -->
                <div class="action-section items-section">
                    <div class="section-header">
                        <span>Items</span>
                    </div>
                    <div class="items-grid">
                        <div v-for="(item, index) in combatItems" :key="index" class="item-slot"
                            :class="{ 'has-item': item, 'disabled': !isPlayerTurn || isProcessing }"
                            @click="useCombatItem(item, index)" :title="item ? item.name : 'Empty'">
                            <div v-if="item" class="item-content">
                                <i :class="item.icon" class="item-icon"></i>
                                <span v-if="item.quantity" class="item-quantity">{{ item.quantity }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Skills Section (9 slots) -->
                <div class="action-section skills-section">
                    <div class="section-header">
                        <span>Skills</span>
                    </div>
                    <div class="skills-grid">
                        <div v-for="(skill, index) in combatSkills" :key="index" class="skill-slot" :class="{
                            'has-skill': skill,
                            'disabled': !isPlayerTurn || isProcessing || (skill && playerStats.rage < skill.rageCost),
                            'available': skill && isPlayerTurn && !isProcessing && playerStats.rage >= skill.rageCost
                        }" @click="useCombatSkill(skill, index)"
                            :title="skill ? `${skill.name} (${skill.rageCost} Rage)` : 'Empty'">
                            <div v-if="skill" class="skill-content">
                                <i :class="skill.icon" class="skill-icon"></i>
                                <div class="skill-cost">{{ skill.rageCost }}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Basic Actions Section -->
                <div class="action-section basic-actions-section">
                    <div class="section-header">
                        <span>Actions</span>
                    </div>
                    <div class="basic-actions">
                        <el-button type="danger" size="large" @click="playerAttack"
                            :disabled="isPlayerTurn === false || isProcessing"
                            :class="{ 'pulse': isPlayerTurn && !isProcessing }">
                            <i class="fas fa-sword"></i> Attack
                        </el-button>
                        <el-button type="info" size="large" @click="skipTurn"
                            :disabled="isPlayerTurn === false || isProcessing">
                            <i class="fas fa-forward"></i> Skip Turn
                        </el-button>
                        <el-button type="info" size="large" @click="defend"
                            :disabled="isPlayerTurn === false || isProcessing">
                            <i class="fas fa-shield"></i> Defend
                        </el-button>
                        <el-button type="default" size="large" @click="flee" :disabled="isProcessing">
                            <i class="fas fa-running"></i> Flee
                        </el-button>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'

export default {
    name: 'CombatScreen',
    setup() {
        const router = useRouter()
        const gameStore = useGameStore()

        const isPlayerTurn = ref(true)
        const isProcessing = ref(false)
        const enemyHealth = ref(50)
        const combatLog = ref([
            { type: 'info', message: 'Combat started!' }
        ])

        const isPlayerAttacking = ref(false)
        const isPlayerHit = ref(false)
        const isEnemyAttacking = ref(false)
        const isEnemyHit = ref(false)
        const isDefending = ref(false)
        const floatingDamage = ref([])
        const playerStatusEffect = ref(null)
        const enemyStatusEffect = ref(null)
        const combatArea = ref(null)

        const playerStats = computed(() => gameStore.playerStats)
        const currentEnemy = computed(() => gameStore.currentEnemy)

        const CRITICAL_CHANCE = 0.15
        const MISS_CHANCE = 0.1
        const DODGE_CHANCE = 0.05

        const combatItems = ref([
            { name: 'Health Potion', icon: 'fas fa-flask', quantity: 3, effect: 'heal', value: 30 },
            { name: 'Mana Potion', icon: 'fas fa-flask', quantity: 2, effect: 'rage', value: 20 },
            null,
            null,
            null,
            null
        ])

        const combatSkills = ref([
            { name: 'Power Strike', icon: 'fas fa-magic', rageCost: 20, type: 'skill' },
            { name: 'Heavy Attack', icon: 'fas fa-hammer', rageCost: 10, type: 'heavy' },
            null,
            null,
            null,
            null,
            null,
            null,
            null
        ])

        const showFloatingDamage = (damage, isCritical, isMiss, isPlayer, position = 'center', isHeal = false) => {
            const damageObj = {
                text: isMiss ? 'MISS!' : (isCritical ? `CRIT! ${damage}` : (isHeal ? `+${damage}` : damage.toString())),
                type: isMiss ? 'miss' : (isCritical ? 'critical' : (isHeal ? 'heal' : (isPlayer ? 'player-damage' : 'enemy-damage'))),
                style: {
                    left: position === 'player' ? '25%' : position === 'enemy' ? '75%' : '50%',
                    top: '40%',
                    animation: `floatUp${Date.now()}`
                }
            }
            floatingDamage.value.push(damageObj)

            setTimeout(() => {
                const index = floatingDamage.value.indexOf(damageObj)
                if (index > -1) {
                    floatingDamage.value.splice(index, 1)
                }
            }, 2000)
        }

        const calculateDamage = (min, max, armour, isCritical = false) => {
            const baseDamage = Math.floor(Math.random() * (max - min + 1)) + min
            const multiplier = isCritical ? 2 : 1
            const finalDamage = Math.max(1, Math.floor((baseDamage * multiplier) - armour))
            return finalDamage
        }

        const checkHit = () => {
            return Math.random() > MISS_CHANCE
        }

        const checkCritical = () => {
            return Math.random() < CRITICAL_CHANCE
        }

        const checkDodge = () => {
            return Math.random() < DODGE_CHANCE
        }

        const playerAttack = () => {
            if (!isPlayerTurn.value || !currentEnemy.value || isProcessing.value) return

            isProcessing.value = true
            isPlayerAttacking.value = true

            setTimeout(() => {
                const hit = checkHit()

                if (!hit) {
                    showFloatingDamage(0, false, true, true, 'enemy')
                    combatLog.value.push({
                        type: 'miss',
                        message: 'You missed!'
                    })
                    isPlayerAttacking.value = false
                    isProcessing.value = false
                    isPlayerTurn.value = false
                    setTimeout(() => {
                        enemyAttack()
                    }, 1000)
                    return
                }

                const isCritical = checkCritical()
                const damage = calculateDamage(
                    playerStats.value.damage.min,
                    playerStats.value.damage.max,
                    currentEnemy.value.armour,
                    isCritical
                )

                isEnemyHit.value = true
                showFloatingDamage(damage, isCritical, false, true, 'enemy')

                enemyHealth.value = Math.max(0, enemyHealth.value - damage)
                combatLog.value.push({
                    type: isCritical ? 'critical' : 'player',
                    message: isCritical
                        ? `Critical hit! You deal ${damage} damage!`
                        : `You attack for ${damage} damage!`
                })

                setTimeout(() => {
                    isPlayerAttacking.value = false
                    isEnemyHit.value = false
                }, 500)

                if (enemyHealth.value <= 0) {
                    combatLog.value.push({
                        type: 'victory',
                        message: 'Enemy defeated!'
                    })
                    setTimeout(() => {
                        gameStore.endCombat(true)
                        router.push('/game-center')
                    }, 2000)
                    return
                }

                isProcessing.value = false
                isPlayerTurn.value = false
                setTimeout(() => {
                    enemyAttack()
                }, 1000)
            }, 300)
        }

        const enemyAttack = () => {
            if (!currentEnemy.value) return

            isEnemyAttacking.value = true

            setTimeout(() => {
                const hit = checkHit()
                const dodged = isDefending.value && checkDodge()

                if (!hit || dodged) {
                    showFloatingDamage(0, false, true, false, 'player')
                    combatLog.value.push({
                        type: dodged ? 'dodge' : 'miss',
                        message: dodged ? 'You dodged the attack!' : `${currentEnemy.value.name} missed!`
                    })
                    isEnemyAttacking.value = false
                    isDefending.value = false
                    isPlayerTurn.value = true
                    return
                }

                const isCritical = checkCritical()
                const damage = calculateDamage(
                    currentEnemy.value.damage.min,
                    currentEnemy.value.damage.max,
                    playerStats.value.armour + (isDefending.value ? 5 : 0),
                    isCritical
                )

                isPlayerHit.value = true
                showFloatingDamage(damage, isCritical, false, false, 'player')

                gameStore.updatePlayerHealth(-damage)
                combatLog.value.push({
                    type: isCritical ? 'critical' : 'enemy',
                    message: isCritical
                        ? `Critical hit! ${currentEnemy.value.name} deals ${damage} damage!`
                        : `${currentEnemy.value.name} attacks for ${damage} damage!`
                })

                setTimeout(() => {
                    isEnemyAttacking.value = false
                    isPlayerHit.value = false
                    isDefending.value = false
                }, 500)

                if (gameStore.playerStats.health <= 0) {
                    combatLog.value.push({
                        type: 'defeat',
                        message: 'You have been defeated!'
                    })
                    setTimeout(() => {
                        gameStore.endCombat(false)
                        router.push('/game-center')
                    }, 2000)
                    return
                }

                isPlayerTurn.value = true
            }, 300)
        }

        const useSkill = () => {
            if (!isPlayerTurn.value || playerStats.value.rage < 20 || isProcessing.value) return

            isProcessing.value = true
            gameStore.updatePlayerRage(-20)
            isPlayerAttacking.value = true

            setTimeout(() => {
                const isCritical = checkCritical()
                const damage = calculateDamage(
                    playerStats.value.damage.min * 2,
                    playerStats.value.damage.max * 2,
                    currentEnemy.value.armour,
                    isCritical
                )

                isEnemyHit.value = true
                showFloatingDamage(damage, isCritical, false, true, 'enemy')

                enemyHealth.value = Math.max(0, enemyHealth.value - damage)
                combatLog.value.push({
                    type: isCritical ? 'critical' : 'skill',
                    message: isCritical
                        ? `Critical skill! You deal ${damage} damage!`
                        : `You use a powerful skill for ${damage} damage!`
                })

                setTimeout(() => {
                    isPlayerAttacking.value = false
                    isEnemyHit.value = false
                }, 500)

                if (enemyHealth.value <= 0) {
                    combatLog.value.push({
                        type: 'victory',
                        message: 'Enemy defeated!'
                    })
                    setTimeout(() => {
                        gameStore.endCombat(true)
                        router.push('/game-center')
                    }, 2000)
                    return
                }

                isProcessing.value = false
                isPlayerTurn.value = false
                setTimeout(() => {
                    enemyAttack()
                }, 1000)
            }, 300)
        }

        const useHeavyAttack = () => {
            if (!isPlayerTurn.value || playerStats.value.rage < 10 || isProcessing.value) return

            isProcessing.value = true
            gameStore.updatePlayerRage(-10)
            isPlayerAttacking.value = true

            setTimeout(() => {
                const hit = checkHit()

                if (!hit) {
                    showFloatingDamage(0, false, true, true, 'enemy')
                    combatLog.value.push({
                        type: 'miss',
                        message: 'Heavy attack missed!'
                    })
                    isPlayerAttacking.value = false
                    isProcessing.value = false
                    isPlayerTurn.value = false
                    setTimeout(() => {
                        enemyAttack()
                    }, 1000)
                    return
                }

                const isCritical = checkCritical()
                const damage = calculateDamage(
                    playerStats.value.damage.min * 1.5,
                    playerStats.value.damage.max * 1.5,
                    currentEnemy.value.armour,
                    isCritical
                )

                isEnemyHit.value = true
                showFloatingDamage(damage, isCritical, false, true, 'enemy')

                enemyHealth.value = Math.max(0, enemyHealth.value - damage)
                combatLog.value.push({
                    type: isCritical ? 'critical' : 'player',
                    message: isCritical
                        ? `Critical heavy attack! You deal ${damage} damage!`
                        : `Heavy attack deals ${damage} damage!`
                })

                setTimeout(() => {
                    isPlayerAttacking.value = false
                    isEnemyHit.value = false
                }, 500)

                if (enemyHealth.value <= 0) {
                    combatLog.value.push({
                        type: 'victory',
                        message: 'Enemy defeated!'
                    })
                    setTimeout(() => {
                        gameStore.endCombat(true)
                        router.push('/game-center')
                    }, 2000)
                    return
                }

                isProcessing.value = false
                isPlayerTurn.value = false
                setTimeout(() => {
                    enemyAttack()
                }, 1000)
            }, 300)
        }

        const defend = () => {
            if (!isPlayerTurn.value || isProcessing.value) return

            isProcessing.value = true
            isDefending.value = true
            playerStatusEffect.value = { type: 'defend', text: 'DEFENDING' }

            combatLog.value.push({
                type: 'info',
                message: 'You take a defensive stance!'
            })

            isPlayerTurn.value = false
            isProcessing.value = false
            setTimeout(() => {
                enemyAttack()
            }, 1000)
        }

        const useItem = () => {
            if (!isPlayerTurn.value || isProcessing.value) return

            isProcessing.value = true
            const healAmount = 30
            gameStore.updatePlayerHealth(healAmount)
            showFloatingDamage(healAmount, false, false, true, 'player', true)
            playerStatusEffect.value = { type: 'heal', text: 'HEALING' }

            combatLog.value.push({
                type: 'heal',
                message: `You use a healing potion and restore ${healAmount} health!`
            })

            setTimeout(() => {
                playerStatusEffect.value = null
            }, 1000)

            isProcessing.value = false
            isPlayerTurn.value = false
            setTimeout(() => {
                enemyAttack()
            }, 1000)
        }

        const skipTurn = () => {
            if (!isPlayerTurn.value || isProcessing.value) return

            combatLog.value.push({
                type: 'info',
                message: 'You skip your turn!'
            })

            isPlayerTurn.value = false
            setTimeout(() => {
                enemyAttack()
            }, 1000)
        }

        const useCombatItem = (item, index) => {
            if (!item || !isPlayerTurn.value || isProcessing.value) return

            isProcessing.value = true

            if (item.effect === 'heal') {
                gameStore.updatePlayerHealth(item.value)
                showFloatingDamage(item.value, false, false, true, 'player', true)
                playerStatusEffect.value = { type: 'heal', text: 'HEALING' }
                combatLog.value.push({
                    type: 'heal',
                    message: `You use ${item.name} and restore ${item.value} health!`
                })
            } else if (item.effect === 'rage') {
                gameStore.updatePlayerRage(item.value)
                combatLog.value.push({
                    type: 'info',
                    message: `You use ${item.name} and restore ${item.value} rage!`
                })
            }

            item.quantity--
            if (item.quantity <= 0) {
                combatItems.value[index] = null
            }

            setTimeout(() => {
                playerStatusEffect.value = null
            }, 1000)

            isProcessing.value = false
            isPlayerTurn.value = false
            setTimeout(() => {
                enemyAttack()
            }, 1000)
        }

        const useCombatSkill = (skill, index) => {
            if (!skill || !isPlayerTurn.value || isProcessing.value || playerStats.value.rage < skill.rageCost) return

            if (skill.type === 'skill') {
                useSkill()
            } else if (skill.type === 'heavy') {
                useHeavyAttack()
            }
        }

        const flee = () => {
            if (Math.random() > 0.3) {
                combatLog.value.push({
                    type: 'info',
                    message: 'You successfully fled from combat!'
                })
                setTimeout(() => {
                    gameStore.endCombat(false)
                    router.push('/game-center')
                }, 1500)
            } else {
                combatLog.value.push({
                    type: 'info',
                    message: 'Failed to flee!'
                })
                isPlayerTurn.value = false
                setTimeout(() => {
                    enemyAttack()
                }, 1000)
            }
        }

        onMounted(() => {
            if (currentEnemy.value) {
                enemyHealth.value = currentEnemy.value.maxHealth
            }
        })

        onUnmounted(() => {
            if (!gameStore.isInCombat) {
                gameStore.endCombat(false)
            }
        })

        return {
            gameStore,
            playerStats,
            currentEnemy,
            enemyHealth,
            combatLog,
            isPlayerTurn,
            isProcessing,
            isPlayerAttacking,
            isPlayerHit,
            isEnemyAttacking,
            isEnemyHit,
            isDefending,
            floatingDamage,
            playerStatusEffect,
            enemyStatusEffect,
            combatArea,
            combatItems,
            combatSkills,
            playerAttack,
            useSkill,
            useHeavyAttack,
            defend,
            useItem,
            skipTurn,
            useCombatItem,
            useCombatSkill,
            flee
        }
    }
}
</script>

<style scoped lang="scss">
.combat-screen {
    width: 100%;
    height: 100vh;
    background-color: #1a1a1a;
    color: #e0e0e0;
    overflow: hidden;
}

.loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}

.loading-content {
    text-align: center;
    color: #fff;

    h2 {
        margin: 2rem 0 1rem;
        font-size: 2rem;
        color: #ff6b35;
    }

    p {
        color: #999;
        font-size: 1.1rem;
    }
}

.loading-spinner {
    width: 60px;
    height: 60px;
    border: 4px solid #333;
    border-top-color: #ff6b35;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

.combat-layout {
    display: grid;
    grid-template-columns: 280px 1fr 280px;
    grid-template-rows: 1fr auto;
    gap: 1rem;
    padding: 1rem;
    height: 100vh;
}

.panel-header {
    font-size: 0.9rem;
    font-weight: 600;
    color: #e0e0e0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.turn-indicator-header {
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.9rem;
    font-weight: bold;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &.player-turn {
        background-color: rgba(40, 167, 69, 0.9);
        color: #fff;
    }

    &.enemy-turn {
        background-color: rgba(220, 53, 69, 0.9);
        color: #fff;
    }

    .turn-message {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
}

.turn-indicator-log {
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    font-weight: bold;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    &.player-turn {
        background-color: rgba(40, 167, 69, 0.2);
        color: #28a745;
        border: 1px solid #28a745;
    }

    &.enemy-turn {
        background-color: rgba(220, 53, 69, 0.2);
        color: #dc3545;
        border: 1px solid #dc3545;
    }

    .turn-message {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
}

.player-panel,
.enemy-panel {
    grid-row: 1;
    background-color: #2d2d2d;
    border: 2px solid #444;

    :deep(.el-card__header) {
        background-color: #1a1a1a;
        border-bottom: 2px solid #444;
        padding: 0.75rem 1rem;
    }

    :deep(.el-card__body) {
        padding: 1rem;
    }
}

.player-panel {
    grid-column: 1;
}

.enemy-panel {
    grid-column: 3;
}

.combat-status {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.character-avatar {
    display: flex;
    justify-content: center;
}

.avatar-image {
    position: relative;
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #1a1a1a;
    border: 2px solid #444;
    border-radius: 4px;

    i {
        font-size: 3rem;
        color: #ffd700;
    }

    &.enemy-avatar i {
        color: #dc3545;
    }

    .avatar-number {
        position: absolute;
        bottom: 2px;
        right: 2px;
        font-size: 0.7rem;
        color: #999;
        background-color: #1a1a1a;
        padding: 2px 4px;
        border-radius: 2px;
    }
}

.status-bars {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.status-bar-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.bar-label {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: #ccc;

    .bar-value {
        font-weight: 600;
    }
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
    padding: 0.5rem;
    background-color: #1a1a1a;
    border-radius: 4px;
}

.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;

    .stat-label {
        font-size: 0.7rem;
        color: #999;
    }

    .stat-value {
        font-size: 0.9rem;
        font-weight: 600;
        color: #ffd700;
    }
}

.enemy-info h3 {
    text-align: center;
    color: #dc3545;
    margin: 0.5rem 0;
}

.combat-arena {
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: #2d2d2d;
    border: 2px solid #444;

    :deep(.el-card__header) {
        background-color: #1a1a1a;
        border-bottom: 2px solid #444;
        padding: 0.75rem 1rem;
    }

    :deep(.el-card__body) {
        padding: 1rem;
        height: 100%;
        display: flex;
        flex-direction: column;

    }
}

.arena-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height: 100%;
}

.combat-area {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background-color: #1a1a1a;
    border-radius: 8px;
    padding: 2rem;
    min-height: 300px;
    height: 100%;
}

.player-side,
.enemy-side {
    flex: 1;
    display: flex;
    justify-content: center;
}

.combat-character {
    text-align: center;
    position: relative;
    transition: all 0.3s ease;

    i {
        font-size: 5rem;
        color: #ffd700;
        display: block;
        margin-bottom: 1rem;
        transition: all 0.3s ease;
    }

    &.enemy-character i {
        color: #dc3545;
    }

    .character-name {
        font-size: 1.2rem;
        font-weight: 600;
        color: #fff;
    }

    &.attacking {
        animation: attackShake 0.5s ease;

        i {
            transform: scale(1.2);
            filter: brightness(1.5);
        }
    }

    &.hit {
        animation: hitFlash 0.5s ease;

        i {
            filter: brightness(2) drop-shadow(0 0 10px #ff0000);
        }
    }

    &.defending {
        i {
            filter: brightness(1.3) drop-shadow(0 0 10px #17a2b8);
        }
    }

    .status-effect {
        position: absolute;
        top: -20px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 0.8rem;
        font-weight: bold;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        animation: statusPulse 1s ease infinite;

        &.defend {
            background-color: #17a2b8;
            color: #fff;
        }

        &.heal {
            background-color: #28a745;
            color: #fff;
        }
    }
}

@keyframes attackShake {

    0%,
    100% {
        transform: translateX(0);
    }

    25% {
        transform: translateX(-10px) translateY(-5px);
    }

    50% {
        transform: translateX(10px) translateY(5px);
    }

    75% {
        transform: translateX(-5px) translateY(-2px);
    }
}

@keyframes hitFlash {

    0%,
    100% {
        transform: scale(1);
        filter: brightness(1);
    }

    50% {
        transform: scale(0.95);
        filter: brightness(2) drop-shadow(0 0 15px #ff0000);
    }
}

@keyframes statusPulse {

    0%,
    100% {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
    }

    50% {
        opacity: 0.7;
        transform: translateX(-50%) translateY(-5px);
    }
}

.damage-number {
    position: absolute;
    font-size: 2rem;
    font-weight: bold;
    pointer-events: none;
    z-index: 1000;
    animation: floatUp 2s ease-out forwards;

    &.player-damage {
        color: #28a745;
    }

    &.enemy-damage {
        color: #dc3545;
    }

    &.critical {
        color: #ffd700;
        font-size: 2.5rem;
        text-shadow: 0 0 10px #ffd700, 0 0 20px #ffd700;
    }

    &.miss {
        color: #6c757d;
        font-size: 1.5rem;
    }

    &.heal {
        color: #28a745;
        font-size: 2rem;
    }
}

@keyframes floatUp {
    0% {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

    50% {
        opacity: 1;
        transform: translateY(-50px) scale(1.2);
    }

    100% {
        opacity: 0;
        transform: translateY(-100px) scale(0.8);
    }
}

.vs-divider {
    font-size: 2rem;
    font-weight: bold;
    color: #ff6b35;
    padding: 0 2rem;
}

.combat-log-wrapper {
    height: 150px;
    min-height: 150px;
    display: flex;
    flex-direction: column;
}

.combat-log {
    flex: 1;
    overflow-y: auto;
    background-color: #1a1a1a;
    border-radius: 4px;
    padding: 1rem;
    font-size: 0.9rem;
    max-height: 100%;
}

.log-entry {
    padding: 0.25rem 0;

    &.player {
        color: #28a745;
    }

    &.enemy {
        color: #dc3545;
    }

    &.skill {
        color: #6f42c1;
    }

    &.heal {
        color: #17a2b8;
    }

    &.victory {
        color: #ffd700;
        font-weight: bold;
    }

    &.defeat {
        color: #dc3545;
        font-weight: bold;
    }

    &.info {
        color: #6c757d;
    }

    &.miss {
        color: #6c757d;
        font-style: italic;
    }

    &.dodge {
        color: #17a2b8;
        font-weight: bold;
    }

    &.critical {
        color: #ffd700;
        font-weight: bold;
        text-shadow: 0 0 5px #ffd700;
    }
}

.combat-action-bar {
    grid-column: 1 / 4;
    grid-row: 2;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1rem;
    padding: 1rem;
    background-color: #2d2d2d;
    border-radius: 8px;
    align-items: start;
}

.action-section {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    height: 100%;
    min-height: 280px;
}

.section-header {
    font-size: 0.9rem;
    font-weight: 600;
    color: #e0e0e0;
    text-align: center;
    padding: 0.5rem;
    background-color: #1a1a1a;
    border-radius: 4px;
}

.items-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 0.5rem;
    flex: 1;
    min-height: 200px;
}

.item-slot {
    width: 100%;
    height: 100%;
    min-height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #1a1a1a;
    border: 2px solid #444;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;

    &:hover:not(.disabled) {
        border-color: #666;
        background-color: #252525;
    }

    &.has-item {
        border-color: #28a745;
        background-color: #1e3a1e;

        &:hover:not(.disabled) {
            border-color: #28a745;
            background-color: #2d4a2d;
            transform: scale(1.05);
        }
    }

    &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
}

.item-content {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    .item-icon {
        font-size: 1.5rem;
        color: #28a745;
    }

    .item-quantity {
        position: absolute;
        bottom: 2px;
        right: 2px;
        font-size: 0.7rem;
        color: #fff;
        background-color: rgba(0, 0, 0, 0.7);
        padding: 1px 3px;
        border-radius: 2px;
    }
}

.skills-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 0.5rem;
    flex: 1;
    min-height: 200px;
}

.skill-slot {
    width: 100%;
    height: 100%;
    min-height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #1a1a1a;
    border: 2px solid #444;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;

    &:hover:not(.disabled) {
        border-color: #666;
        background-color: #252525;
    }

    &.has-skill {
        border-color: #6f42c1;
        background-color: #2a1a3a;

        &.available {
            border-color: #ffd700;
            background-color: #3a2a1a;
            animation: skillPulse 1.5s ease infinite;

            &:hover {
                transform: scale(1.05);
                box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
            }
        }

        &:hover:not(.disabled) {
            border-color: #6f42c1;
            background-color: #3a2a3a;
        }
    }

    &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
}

@keyframes skillPulse {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.7);
    }

    50% {
        box-shadow: 0 0 0 5px rgba(255, 215, 0, 0);
    }
}

.skill-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;

    .skill-icon {
        font-size: 1.5rem;
        color: #6f42c1;
    }

    .skill-cost {
        position: absolute;
        bottom: 2px;
        right: 2px;
        font-size: 0.7rem;
        color: #ffd700;
        background-color: rgba(0, 0, 0, 0.7);
        padding: 1px 3px;
        border-radius: 2px;
        font-weight: bold;
    }
}

.basic-actions {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
    justify-content: flex-start;
}

.basic-actions .el-button {
    width: 100%;
    min-height: 50px;
    transition: all 0.3s ease;

    &.pulse {
        animation: buttonPulse 1.5s ease infinite;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
}

@keyframes buttonPulse {

    0%,
    100% {
        transform: scale(1);
        box-shadow: 0 0 0 0 rgba(255, 107, 53, 0.7);
    }

    50% {
        transform: scale(1.05);
        box-shadow: 0 0 0 10px rgba(255, 107, 53, 0);
    }
}
</style>
