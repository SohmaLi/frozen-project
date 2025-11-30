# Game Center - Development Todo List

Danh sách các tính năng cần phát triển để hoàn thiện game "The Crazy Hyper-Dungeon Chronicles"

## 🎮 Core Game Systems

### 1. Game State Management
- [ ] Tạo `gameStore.js` với Pinia để quản lý game state
  - [ ] Player state (health, rage, stats, position)
  - [ ] Game time tracking
  - [ ] Current level/dungeon
  - [ ] Game session data
- [ ] Tạo `playerStore.js` cho character data
  - [ ] Character stats (damage, armour, speed)
  - [ ] Resources (food, water)
  - [ ] Level và experience
  - [ ] Skills và abilities

### 2. Game Loop & Timing
- [ ] Implement game timer (time spent tracking)
- [ ] Real-time stat updates (food/water depletion)
- [ ] Day/night cycle (optional)
- [ ] Pause/resume functionality

## 👤 Character System

### 3. Character Stats & Progression
- [ ] Leveling system với experience points
- [ ] Stat points allocation
- [ ] Health và Rage regeneration logic
- [ ] Food/Water consumption system
- [ ] Character death và respawn mechanics

### 4. Character Status Panel
- [ ] Real-time health bar updates
- [ ] Rage bar với visual effects
- [ ] Food/Water bars với depletion warnings
- [ ] Stat display với tooltips
- [ ] Character avatar customization

## ⚔️ Combat System

### 5. Basic Combat
- [ ] Attack mechanics (melee/ranged)
- [ ] Damage calculation (base damage + equipment)
- [ ] Critical hit system
- [ ] Combat animations
- [ ] Hit detection và collision

### 6. Enemy System
- [ ] Enemy spawn system
- [ ] Enemy AI (patrol, chase, attack)
- [ ] Enemy types với different stats
- [ ] Enemy health bars
- [ ] Enemy death và loot drops
- [ ] Enemy respawn timers

### 7. Combat UI
- [ ] Damage numbers display
- [ ] Combat log
- [ ] Enemy health indicators
- [ ] Attack cooldown indicators

## 🎒 Inventory & Equipment System

### 8. Inventory Management
- [ ] Drag & drop items
- [ ] Item stacking logic
- [ ] Item weight calculation
- [ ] Inventory sorting (by type, weight, value)
- [ ] Item tooltips với stats
- [ ] Item quantity management

### 9. Equipment System
- [ ] Equipment slots (head, chest, hands, legs, feet, ring, neck, belt, weapon, shield)
- [ ] Equipment stats application
- [ ] Visual equipment changes
- [ ] Equipment durability (optional)
- [ ] Equipment set bonuses

### 10. Item System
- [ ] Item database với types:
  - [ ] Weapons (swords, axes, bows)
  - [ ] Armor (helmet, chest, legs, boots)
  - [ ] Accessories (rings, necklaces, belts)
  - [ ] Consumables (potions, food, scrolls)
  - [ ] Materials và resources
- [ ] Item rarity system (common, rare, epic, legendary)
- [ ] Item generation với random stats
- [ ] Item icons/sprites

## 🗺️ Dungeon & Map System

### 11. Dungeon Generation
- [ ] Procedural dungeon generation
- [ ] Room-based dungeon layout
- [ ] Corridor generation
- [ ] Door và wall placement
- [ ] Multiple dungeon levels
- [ ] Dungeon themes/variations

### 12. Map Features
- [ ] Interactive objects (chests, doors, switches)
- [ ] Trap system
- [ ] Secret rooms
- [ ] Map exploration tracking
- [ ] Minimap (optional)

### 13. Tile System
- [ ] Different floor tile types
- [ ] Wall tiles
- [ ] Decorative elements
- [ ] Tile-based collision

## 🎯 Skills & Abilities

### 14. Relics System
- [ ] 7 relics slots
- [ ] Relic collection mechanics
- [ ] Relic powers/abilities
- [ ] Relic visual effects
- [ ] Relic combination effects

### 15. Powers System
- [ ] Powers menu
- [ ] Active abilities
- [ ] Passive abilities
- [ ] Ability cooldowns
- [ ] Ability effects visualization

## 🎨 Visual & Audio

### 16. Graphics Improvements
- [ ] Sprite sheets cho characters
- [ ] Sprite sheets cho enemies
- [ ] Item sprites/icons
- [ ] Particle effects (combat, magic)
- [ ] Lighting effects
- [ ] Screen shake effects
- [ ] Damage flash effects

### 17. Animations
- [ ] Character walk animations
- [ ] Attack animations
- [ ] Enemy animations
- [ ] UI animations (bars, panels)
- [ ] Transition effects

### 18. Audio System
~~Removed - không cần audio system~~

## 💾 Save & Load System

### 19. Game Save
- [ ] Save game state to localStorage
- [ ] Save character data
- [ ] Save inventory
- [ ] Save dungeon progress
- [ ] Multiple save slots
- [ ] Auto-save functionality

### 20. Game Load
- [ ] Load game from save file
- [ ] Validate save data
- [ ] Resume game state
- [ ] Error handling cho corrupted saves

## 🎮 Gameplay Features

### 21. Loot System
- [ ] Loot drop from enemies
- [ ] Chest loot generation
- [ ] Loot rarity distribution
- [ ] Gold/currency system
- [ ] Loot pickup animations

### 22. Quest System (Optional)
- [ ] Quest objectives
- [ ] Quest tracking
- [ ] Quest rewards
- [ ] Quest log UI

### 23. Shop System (Optional)
- [ ] Shop interface
- [ ] Buy/sell items
- [ ] Currency management
- [ ] Shop inventory

## 🖥️ UI/UX Improvements

### 24. UI Enhancements
- [ ] Tooltips cho tất cả elements
- [ ] Context menus (right-click)
- [ ] Keyboard shortcuts
- [ ] Settings menu
- [ ] Help/tutorial system
- [ ] Notification system

### 25. Panel Interactions
- [ ] Click handlers cho equipment slots
- [ ] Drag & drop between panels
- [ ] Item comparison tooltips
- [ ] Quick actions (use item, equip, drop)

### 26. Responsive Design
- [ ] Mobile-friendly controls
- [ ] Touch gestures
- [ ] Adaptive UI scaling
- [ ] Panel resizing

## 🔧 Technical Improvements

### 27. Performance Optimization
- [ ] Object pooling cho enemies
- [ ] Sprite batching
- [ ] Efficient collision detection
- [ ] Memory management
- [ ] Frame rate optimization

### 28. Code Organization
- [ ] Separate game logic từ UI
- [ ] Game service layer
- [ ] Utility functions
- [ ] Constants file
- [ ] Type definitions (JSDoc hoặc TypeScript)

### 29. Testing
- [ ] Unit tests cho game logic
- [ ] Integration tests
- [ ] Performance testing
- [ ] Bug tracking

## 📊 Analytics & Debugging

### 30. Debug Tools
- [ ] Debug panel
- [ ] Console commands
- [ ] Performance monitor
- [ ] State inspector
- [ ] Cheat codes (dev mode)

### 31. Game Analytics
- [ ] Play time tracking
- [ ] Death statistics
- [ ] Item collection stats
- [ ] Achievement system (optional)

## 🎯 Polish & Final Touches

### 32. Game Balance
- [ ] Difficulty scaling
- [ ] Enemy difficulty curve
- [ ] Loot drop rates
- [ ] Resource consumption rates
- [ ] Stat balance

### 33. Visual Polish
- [ ] Consistent art style
- [ ] Color scheme refinement
- [ ] UI consistency
- [ ] Loading screens
- [ ] Game over screen

### 34. Documentation
- [ ] Game mechanics documentation
- [ ] Code documentation
- [ ] User guide
- [ ] Developer notes

---

## 📝 Priority Levels

### High Priority (Core Gameplay)
- Items 1-4: Game State & Character System
- Items 5-7: Combat System
- Items 8-10: Inventory & Equipment
- Items 19-20: Save/Load

### Medium Priority (Game Features)
- Items 11-13: Dungeon System
- Items 14-15: Skills & Abilities
- Items 21-22: Loot & Quests
- Items 24-25: UI Improvements

### Low Priority (Polish)
- Items 16-18: Visual & Audio
- Items 26-28: Technical Improvements
- Items 30-34: Analytics & Polish

---

## 🚀 Quick Start Recommendations

Để bắt đầu phát triển, nên ưu tiên:

1. **Game Store** - Tạo Pinia store để quản lý game state
2. **Character Stats** - Implement stat system và calculations
3. **Combat Basics** - Thêm attack mechanics và enemy AI
4. **Inventory System** - Hoàn thiện drag & drop và item management
5. **Save System** - Implement save/load để test dễ dàng hơn

Sau đó mới đến các tính năng nâng cao như dungeon generation, advanced combat, và visual effects.

