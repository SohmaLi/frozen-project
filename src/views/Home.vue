<template>
  <div class="home">
    <!-- Featured Product Section -->
    <div class="featured-section">
      <el-card class="featured-product" shadow="hover">
        <div class="product-content">
          <div class="product-image">
            <el-image src="https://via.placeholder.com/400x300?text=Frozen+Vegetables" alt="Featured Product"
              fit="cover" />
          </div>
          <div class="product-info">
            <h2>Fresh Frozen Vegetables</h2>
            <div class="rating">
              <el-rate v-model="rating" disabled show-score />
              <span class="review-count">(99+ Review)</span>
            </div>
            <p class="description">
              This premium frozen vegetable mix brings nutrition and convenience to your kitchen.
              Our carefully selected vegetables are flash-frozen to preserve their natural goodness,
              perfect for any healthy meal.
            </p>
            <div class="price">$14.99</div>

            <div class="product-options">
              <div class="size-options">
                <span>Size:</span>
                <el-radio-group v-model="selectedSize">
                  <el-radio-button label="S">S</el-radio-button>
                  <el-radio-button label="M">M</el-radio-button>
                  <el-radio-button label="L">L</el-radio-button>
                </el-radio-group>
              </div>

              <div class="quantity-selector">
                <el-input-number v-model="quantity" :min="1" :max="10" />
              </div>
            </div>

            <div class="product-actions">
              <el-button circle size="large" @click="toggleFavorite">
                <el-icon><i class="fas fa-heart" :class="{ 'favorited': isFavorited }"></i></el-icon>
              </el-button>
              <el-button type="info" size="large">
                <el-icon><i class="fas fa-shopping-cart"></i></el-icon>
                Add to cart
              </el-button>
              <el-button type="success" size="large">
                <el-icon><i class="fas fa-bolt"></i></el-icon>
                Buy now
              </el-button>
            </div>
          </div>
        </div>
      </el-card>

      <div class="banners">
        <el-card class="banner banner-1" shadow="hover">
          <h3>FROZEN FOOD PRODUCTS FROM TOP BRANDS</h3>
          <el-button type="primary" size="large">Buy now →</el-button>
        </el-card>
        <el-card class="banner banner-2" shadow="hover">
          <h3>WINTER BIG SALE 50% OFF</h3>
          <el-button type="success" size="large">SHOP NOW</el-button>
        </el-card>
      </div>
    </div>

    <!-- Product Grid -->
    <div class="product-grid-section">
      <div class="section-header">
        <h3>Popular Products</h3>
        <el-button type="primary" text>
          <el-icon><i class="fas fa-arrow-right"></i></el-icon>
        </el-button>
      </div>
      <el-row :gutter="20" class="product-grid">
        <el-col :span="6" v-for="product in featuredProducts" :key="product.id">
          <el-card class="product-card" shadow="hover">
            <el-image :src="product.image" :alt="product.name" fit="cover" class="card-image" />
            <h4>{{ product.name }}</h4>
            <div class="card-price">${{ product.price }}</div>
            <div class="card-rating">★ {{ product.rating }}</div>
            <el-button type="success" circle size="small" class="add-btn">
              <el-icon><i class="fas fa-plus"></i></el-icon>
            </el-button>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- Daily Deals -->
    <div class="daily-deals">
      <div class="deals-header">
        <h3>Daily Deals</h3>
        <div class="timer">01h:15m:32s</div>
        <button class="view-all-btn">View all <i class="fas fa-arrow-right"></i></button>
      </div>
      <div class="deals-list">
        <div class="deal-item" v-for="deal in dailyDeals" :key="deal.id">
          <img :src="deal.image" :alt="deal.name">
          <div class="deal-info">
            <h4>{{ deal.name }}</h4>
            <div class="deal-prices">
              <span class="old-price">${{ deal.oldPrice }}</span>
              <span class="new-price">${{ deal.newPrice }}</span>
            </div>
            <div class="stock-status" :class="deal.inStock ? 'in-stock' : 'out-of-stock'">
              {{ deal.stock }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Categories -->
    <div class="categories-section">
      <div class="section-header">
        <h3>Explore Popular Categories</h3>
        <button class="view-all-btn">View all <i class="fas fa-arrow-right"></i></button>
      </div>
      <div class="categories-grid">
        <div class="category-card" v-for="category in categories" :key="category.id">
          <div class="category-icon">{{ category.icon }}</div>
          <h4>{{ category.name }}</h4>
          <p>{{ category.count }} Items</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useHomeLogic } from './Home/HomeScript.js'

export default {
  name: 'Home',
  setup() {
    return useHomeLogic()
  }
}
</script>

<style scoped>
/* Styles are loaded conditionally from main.js based on route */
</style>
