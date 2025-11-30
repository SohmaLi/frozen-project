<template>
  <div id="app">
    <!-- Dashboard Sidebar -->
    <el-aside class="dashboard" width="280px">
      <div class="dashboard-header">
        <h1 class="logo">TOP FROZEN</h1>
      </div>

      <el-menu class="dashboard-nav" :default-active="activeMenu" router background-color="transparent"
        text-color="#6c757d" active-text-color="#ff6b35">
        <el-menu-item index="/">
          <el-icon><i class="fas fa-home"></i></el-icon>
          <span>Home</span>
        </el-menu-item>
        <el-menu-item index="/products">
          <el-icon><i class="fas fa-compass"></i></el-icon>
          <span>Explore</span>
        </el-menu-item>
        <el-menu-item index="/articles">
          <el-icon><i class="fas fa-newspaper"></i></el-icon>
          <span>Articles</span>
        </el-menu-item>
        <el-menu-item index="/game-center">
          <el-icon><i class="fas fa-gamepad"></i></el-icon>
          <span>Game Center</span>
        </el-menu-item>
        <el-menu-item index="/orders">
          <el-icon><i class="fas fa-file-alt"></i></el-icon>
          <span>Order</span>
        </el-menu-item>
        <el-menu-item index="/cart">
          <el-icon><i class="fas fa-shopping-cart"></i></el-icon>
          <span>Cart</span>
        </el-menu-item>
        <el-menu-item index="/profile">
          <el-icon><i class="fas fa-user"></i></el-icon>
          <span>Profile</span>
        </el-menu-item>
        <el-menu-item index="/contact">
          <el-icon><i class="fas fa-envelope"></i></el-icon>
          <span>Contact Us</span>
        </el-menu-item>
        <el-menu-item index="/settings">
          <el-icon><i class="fas fa-cog"></i></el-icon>
          <span>Settings</span>
        </el-menu-item>
        <el-menu-item index="/demo">
          <el-icon><i class="fas fa-palette"></i></el-icon>
          <span>Element Demo</span>
        </el-menu-item>
      </el-menu>

      <el-card class="help-section" shadow="never">
        <div class="help-content">
          <div class="help-icon"><i class="fas fa-plus"></i></div>
          <p>If you require assistance, please reach out to our support team for immediate help.</p>
          <el-button type="primary" size="small" class="help-button">Get Help</el-button>
        </div>
      </el-card>
    </el-aside>

    <!-- Main Content Area -->
    <div class="main-wrapper">
      <!-- Header -->
      <el-header class="main-header" height="120px">
        <div class="header-content">
          <div class="header-text">
            <h1>Frozen Products</h1>
            <p>A guide to choosing and caring for frozen products that brighten your kitchen.</p>
          </div>
          <div class="search-section">
            <el-input v-model="searchQuery" placeholder="Search Product" class="search-input" size="large">
              <template #prefix>
                <el-icon><i class="fas fa-search"></i></el-icon>
              </template>
            </el-input>
            <div class="search-buttons">
              <el-button type="success" size="large" circle>
                <el-icon><i class="fas fa-search"></i></el-icon>
              </el-button>
              <el-button type="info" size="large" circle>
                <el-icon><i class="fas fa-filter"></i></el-icon>
              </el-button>
              <el-button type="warning" size="large" circle>
                <el-icon><i class="fas fa-sort"></i></el-icon>
              </el-button>
            </div>
          </div>
        </div>
      </el-header>

      <!-- Main Content -->
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: 'App',
  setup() {
    const route = useRoute()
    const searchQuery = ref('')

    const activeMenu = computed(() => {
      return route.path
    })

    return {
      searchQuery,
      activeMenu
    }
  }
}
</script>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  background-color: #f8f9fa;
}

/* Dashboard Sidebar */
.dashboard {
  background-color: white;
  border-right: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 1000;
}

.dashboard-header {
  padding: 2rem 1.5rem;
  border-bottom: 1px solid #e9ecef;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0;
  letter-spacing: 1px;
}

.dashboard-nav {
  flex: 1;
  padding: 1rem 0;
}

.dashboard-nav .el-menu-item {
  margin: 0.25rem 0;
  border-radius: 0 25px 25px 0;
  margin-right: 1rem;
}

.dashboard-nav .el-menu-item:hover {
  background-color: #f8f9fa;
}

.dashboard-nav .el-menu-item.is-active {
  background-color: #fff3cd;
  color: #ff6b35;
  border-left: 4px solid #ff6b35;
}

.dashboard-nav .el-icon {
  margin-right: 1rem;
  font-size: 1.2rem;
  width: 20px;
  text-align: center;
}

.help-section {
  margin: 1rem;
  background-color: #ff6b35;
  border: none;
}

.help-section .el-card__body {
  padding: 1.5rem;
  color: white;
}

.help-content {
  position: relative;
}

.help-icon {
  position: absolute;
  top: -10px;
  left: -10px;
  width: 30px;
  height: 30px;
  background-color: white;
  color: #ff6b35;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
}

.help-content p {
  margin: 1rem 0;
  font-size: 0.9rem;
  line-height: 1.4;
}

.help-button {
  background-color: white;
  color: #ff6b35;
  border: none;
}

.help-button:hover {
  background-color: #f8f9fa;
}

/* Main Wrapper */
.main-wrapper {
  flex: 1;
  margin-left: 280px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Main Header */
.main-header {
  background-color: white;
  padding: 2rem;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  align-items: center;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.header-text h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
}

.header-text p {
  color: #6c757d;
  margin: 0;
  font-size: 1.1rem;
}

.search-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.search-input {
  width: 300px;
}

.search-buttons {
  display: flex;
  gap: 0.5rem;
}

/* Main Content */
.main-content {
  flex: 1;
  padding: 2rem;
  background-color: #f8f9fa;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .main-wrapper {
    margin-left: 250px;
  }

  .header-content {
    flex-direction: column;
    gap: 1.5rem;
    align-items: flex-start;
  }

  .search-section {
    width: 100%;
    justify-content: space-between;
  }

  .search-input {
    width: 250px;
  }
}

@media (max-width: 768px) {
  .dashboard {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .dashboard.open {
    transform: translateX(0);
  }

  .main-wrapper {
    margin-left: 0;
  }

  .header-text h1 {
    font-size: 2rem;
  }

  .search-input {
    width: 200px;
  }

  .search-buttons {
    display: none;
  }
}
</style>
