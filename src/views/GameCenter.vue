<template>
    <div class="game-center">
        <div class="game-layout">
            <!-- Status Panel - Top Left -->
            <el-card class="status-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>thông tin nhân vật Status</span>
                    </div>
                </template>
                <div class="status-content">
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
                                <span class="bar-value">100/120</span>
                            </div>
                            <el-progress :percentage="83" :color="'#dc3545'" :stroke-width="20" :show-text="false" />
                        </div>

                        <div class="status-bar-item">
                            <div class="bar-label">
                                <span>Rage</span>
                                <span class="bar-value">65/110</span>
                            </div>
                            <el-progress :percentage="59" :color="'#6f42c1'" :stroke-width="20" :show-text="false" />
                        </div>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-label">Damage</span>
                            <span class="stat-value">6-13</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Armour</span>
                            <span class="stat-value">8</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Speed</span>
                            <span class="stat-value">3</span>
                        </div>
                    </div>

                    <div class="resource-bars">
                        <div class="resource-bar-item">
                            <div class="bar-label">
                                <span>Food</span>
                                <span class="bar-value">62/100</span>
                            </div>
                            <el-progress :percentage="62" :color="'#28a745'" :stroke-width="15" :show-text="false" />
                        </div>

                        <div class="resource-bar-item">
                            <div class="bar-label">
                                <span>Water</span>
                                <span class="bar-value">36/100</span>
                            </div>
                            <el-progress :percentage="36" :color="'#007bff'" :stroke-width="15" :show-text="false" />
                        </div>
                    </div>

                    <div class="action-buttons">
                        <el-button type="primary" size="small">Powers</el-button>
                        <el-button type="default" size="small">Menu</el-button>
                    </div>
                </div>
            </el-card>

            <!-- Paperdoll/Equipment Panel - Bottom Left -->
            <el-card class="equipment-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>Paperdoll</span>
                        <span class="panel-subtitle">bảng trang bị</span>
                    </div>
                </template>
                <div class="equipment-grid">
                    <div class="equipment-slot" v-for="(slot, index) in equipmentSlots" :key="index">
                        <div class="slot-item" :class="{ 'has-item': slot.item }" :title="slot.name">
                            <i v-if="slot.item" :class="slot.item.icon"></i>
                            <span v-else class="slot-placeholder">{{ slot.name }}</span>
                        </div>
                    </div>
                </div>
            </el-card>

            <!-- Game Screen - Center -->
            <el-card class="game-screen-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>Lighting the Path Ahead</span>
                        <span class="panel-subtitle">màn hình game</span>
                    </div>
                </template>
                <div class="game-screen-wrapper">
                    <div ref="gameContainer" class="phaser-container"></div>
                    <div class="game-info">
                        <span class="game-time">Time spent: {{ gameTime }}</span>
                        <span class="game-level">Level {{ currentLevel }}</span>
                    </div>
                </div>
            </el-card>

            <!-- Skills/Relics Panel - Below Game Screen -->
            <el-card class="relics-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>The Seven Relics</span>
                        <span class="panel-subtitle">bảng kỹ năng</span>
                    </div>
                </template>
                <div class="relics-grid">
                    <div class="relic-slot" v-for="(relic, index) in relics" :key="index"
                        :class="{ 'has-relic': relic }">
                        <i v-if="relic" :class="relic.icon" class="relic-icon"></i>
                        <span v-else class="relic-placeholder">{{ index + 1 }}</span>
                    </div>
                </div>
            </el-card>

            <!-- Inventory Panel - Right Side -->
            <el-card class="inventory-panel" shadow="hover">
                <template #header>
                    <div class="panel-header">
                        <span>Inventory</span>
                        <span class="panel-subtitle">bằng túi nhân vật</span>
                    </div>
                </template>
                <div class="inventory-content">
                    <div class="inventory-grid">
                        <div class="inventory-slot" v-for="(item, index) in inventorySlots" :key="index"
                            :class="{ 'has-item': item }">
                            <div v-if="item" class="item-content">
                                <i :class="item.icon" class="item-icon"></i>
                                <span v-if="item.quantity" class="item-quantity">{{ item.quantity }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="inventory-footer">
                        <span class="weight-info">Kg. {{ currentWeight }}/{{ maxWeight }}</span>
                        <span class="gold-info">{{ gold }}</span>
                    </div>
                </div>
            </el-card>
        </div>
    </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'
import Phaser from 'phaser'

export default {
    name: 'GameCenter',
    setup() {
        const router = useRouter()
        const gameStore = useGameStore()
        const gameContainer = ref(null)
        let game = null

        const equipmentSlots = ref([
            { name: 'Head', item: null },
            { name: 'Chest', item: null },
            { name: 'Hands', item: { icon: 'fas fa-hand-paper' } },
            { name: 'Legs', item: null },
            { name: 'Feet', item: null },
            { name: 'Ring', item: { icon: 'fas fa-ring' } },
            { name: 'Neck', item: null },
            { name: 'Belt', item: { icon: 'fas fa-belt' } },
            { name: 'Weapon', item: null },
            { name: 'Shield', item: null },
            { name: 'Potion', item: { icon: 'fas fa-flask', quantity: 4 } }
        ])

        const relics = ref([
            { icon: 'fas fa-book', color: '#dc3545' },
            null,
            null,
            null,
            null,
            null,
            null
        ])

        const createInventorySlots = () => {
            const items = [
                { icon: 'fas fa-drumstick-bite', quantity: 12 },
                { icon: 'fas fa-mushroom', quantity: 5 },
                { icon: 'fas fa-flask', quantity: 3 },
                { icon: 'fas fa-flask', quantity: 2 },
                { icon: 'fas fa-axe', quantity: 1 },
                { icon: 'fas fa-scroll', quantity: 4 },
                { icon: 'fas fa-apple-alt', quantity: 8 },
                { icon: 'fas fa-cheese', quantity: 6 }
            ]
            const totalSlots = 60
            const slots = [...items]
            for (let i = items.length; i < totalSlots; i++) {
                slots.push(null)
            }
            return slots
        }

        const inventorySlots = ref(createInventorySlots())

        const initPhaserGame = () => {
            if (!gameContainer.value) return

            const viewWidth = gameContainer.value.clientWidth
            const viewHeight = gameContainer.value.clientHeight

            const config = {
                type: Phaser.AUTO,
                width: viewWidth,
                height: viewHeight,
                parent: gameContainer.value,
                backgroundColor: '#1a1a1a',
                physics: {
                    default: 'arcade',
                    arcade: {
                        gravity: { y: 0 },
                        debug: false
                    }
                },
                scene: {
                    create: createScene,
                    update: updateScene
                }
            }

            game = new Phaser.Game(config)
        }

        const createScene = function () {
            const viewWidth = this.cameras.main.width
            const viewHeight = this.cameras.main.height

            const mapWidth = 800
            const mapHeight = 600

            this.mapWidth = mapWidth
            this.mapHeight = mapHeight

            this.add.rectangle(mapWidth / 2, mapHeight / 2, mapWidth, mapHeight, 0x2d2d2d)

            const floorTiles = this.add.group()
            const tileSize = 32
            const cols = Math.floor(mapWidth / tileSize)
            const rows = Math.floor(mapHeight / tileSize)

            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const tile = this.add.rectangle(
                        x * tileSize + tileSize / 2,
                        y * tileSize + tileSize / 2,
                        tileSize - 2,
                        tileSize - 2,
                        0x3a3a3a
                    )
                    floorTiles.add(tile)
                }
            }

            const torch1 = this.add.circle(mapWidth * 0.2, mapHeight * 0.3, 20, 0xff6b35)
            const torch2 = this.add.circle(mapWidth * 0.8, mapHeight * 0.7, 20, 0xff6b35)

            this.physics.world.setBounds(0, 0, mapWidth, mapHeight)

            const player = this.add.rectangle(mapWidth / 2, mapHeight / 2, 24, 32, 0xffd700)
            this.physics.add.existing(player)
            player.body.setCollideWorldBounds(true)
            this.player = player

            const skeleton = this.add.rectangle(mapWidth * 0.6, mapHeight * 0.4, 20, 28, 0xcccccc)
            this.physics.add.existing(skeleton)
            skeleton.body.setImmovable(true)
            skeleton.enemyType = 'skeleton'
            skeleton.enemyData = {
                name: 'Skeleton',
                health: 50,
                maxHealth: 50,
                damage: { min: 3, max: 8 },
                armour: 2
            }
            this.enemies = [skeleton]

            const chest = this.add.rectangle(mapWidth * 0.3, mapHeight * 0.6, 30, 25, 0x8b4513)

            this.physics.add.overlap(player, this.enemies, (playerObj, enemyObj) => {
                if (!this.scene.isActive()) return
                gameStore.startCombat(enemyObj.enemyData)
                router.push('/game-center/combat')
            }, null, this)

            this.cameras.main.setBounds(0, 0, mapWidth, mapHeight)
            this.cameras.main.startFollow(player, true, 0.1, 0.1)
            this.cameras.main.setZoom(1)

            this.cursors = this.input.keyboard.createCursorKeys()
        }

        const updateScene = function () {
            if (!this.cursors || !this.player) return

            const speed = 150
            const playerHalfWidth = 12
            const playerHalfHeight = 16

            if (this.cursors.left.isDown) {
                const newX = this.player.x - speed * this.game.loop.delta / 1000
                if (newX >= playerHalfWidth) {
                    this.player.x = newX
                }
            } else if (this.cursors.right.isDown) {
                const newX = this.player.x + speed * this.game.loop.delta / 1000
                if (newX <= this.mapWidth - playerHalfWidth) {
                    this.player.x = newX
                }
            }

            if (this.cursors.up.isDown) {
                const newY = this.player.y - speed * this.game.loop.delta / 1000
                if (newY >= playerHalfHeight) {
                    this.player.y = newY
                }
            } else if (this.cursors.down.isDown) {
                const newY = this.player.y + speed * this.game.loop.delta / 1000
                if (newY <= this.mapHeight - playerHalfHeight) {
                    this.player.y = newY
                }
            }
        }

        onMounted(() => {
            setTimeout(() => {
                initPhaserGame()
            }, 100)
        })

        onUnmounted(() => {
            if (game) {
                game.destroy(true)
                game = null
            }
        })

        return {
            gameContainer,
            gameTime: gameStore.formattedGameTime,
            currentLevel: gameStore.currentLevel,
            currentWeight: gameStore.currentWeight,
            maxWeight: gameStore.maxWeight,
            gold: gameStore.gold,
            equipmentSlots,
            relics,
            inventorySlots
        }
    }
}
</script>

<style scoped lang="scss">
.game-center {
    width: 100%;
    height: 100%;
    padding: 0;
    background-color: #1a1a1a;
    color: #e0e0e0;
}

.game-layout {
    display: grid;
    grid-template-columns: 280px 1fr 320px;
    grid-template-rows: auto 1fr auto;
    gap: 1rem;
    padding: 1rem;
    height: calc(100vh - 200px);
    min-height: 600px;
}

.panel-header {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: #e0e0e0;

    .panel-subtitle {
        font-size: 0.75rem;
        font-weight: 400;
        color: #999;
    }
}

.status-panel {
    grid-column: 1;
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

.status-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.character-avatar {
    display: flex;
    justify-content: center;
    margin-bottom: 0.5rem;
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

.status-bars,
.resource-bars {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.status-bar-item,
.resource-bar-item {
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

.action-buttons {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.5rem;
}

.equipment-panel {
    grid-column: 1;
    grid-row: 2/4;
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

.equipment-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
    padding: 0.5rem;
}

.equipment-slot {
    aspect-ratio: 1;
}

.slot-item {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #1a1a1a;
    border: 2px solid #444;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        border-color: #666;
        background-color: #252525;
    }

    &.has-item {
        border-color: #28a745;
        background-color: #1e3a1e;

        i {
            font-size: 1.5rem;
            color: #28a745;
        }
    }

    .slot-placeholder {
        font-size: 0.6rem;
        color: #666;
        text-align: center;
        padding: 0.25rem;
    }
}

.game-screen-panel {
    grid-column: 2;
    grid-row: 1 / 3;
    background-color: #2d2d2d;
    border: 2px solid #444;

    :deep(.el-card__header) {
        background-color: #1a1a1a;
        border-bottom: 2px solid #444;
        padding: 0.75rem 1rem;
    }

    :deep(.el-card__body) {
        padding: 0;
        height: 100%;
        display: flex;
        flex-direction: column;
    }
}

.game-screen-wrapper {
    flex: 1;
    position: relative;
    display: flex;
    flex-direction: column;
}

.phaser-container {
    flex: 1;
    min-height: 400px;
    background-color: #1a1a1a;
    border-radius: 4px;
    overflow: hidden;
}

.game-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 1rem;
    background-color: rgba(0, 0, 0, 0.7);
    color: #fff;
    font-size: 0.8rem;
}

.relics-panel {
    grid-column: 2;
    grid-row: 3;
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

.relics-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 0.5rem;
}

.relic-slot {
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #1a1a1a;
    border: 2px solid #444;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
        border-color: #666;
        background-color: #252525;
    }

    &.has-relic {
        border-color: #dc3545;
        background-color: #3a1a1a;

        .relic-icon {
            font-size: 1.5rem;
            color: #dc3545;
        }
    }

    .relic-placeholder {
        font-size: 0.8rem;
        color: #666;
    }
}

.inventory-panel {
    grid-column: 3;
    grid-row: 1 / 4;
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

.inventory-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.inventory-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 0.5rem;
    padding: 0.5rem;
    background-color: #1a1a1a;
    border-radius: 4px;
    overflow-y: auto;
    max-height: calc(100vh - 400px);
}

.inventory-slot {
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #252525;
    border: 1px solid #444;
    border-radius: 2px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;

    &:hover {
        border-color: #666;
        background-color: #2d2d2d;
    }

    &.has-item {
        border-color: #666;
        background-color: #1a1a1a;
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
        font-size: 1.2rem;
        color: #ffd700;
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

.inventory-footer {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0.5rem;
    margin-top: 0.5rem;
    border-top: 1px solid #444;
    font-size: 0.8rem;

    .weight-info {
        color: #999;
    }

    .gold-info {
        color: #ffd700;
        font-weight: 600;
    }
}

@media (max-width: 1400px) {
    .game-layout {
        grid-template-columns: 250px 1fr 280px;
    }
}

@media (max-width: 1200px) {
    .game-layout {
        grid-template-columns: 1fr;
        grid-template-rows: auto;
        height: auto;
    }

    .status-panel,
    .equipment-panel,
    .game-screen-panel,
    .relics-panel,
    .inventory-panel {
        grid-column: 1;
        grid-row: auto;
    }
}
</style>
