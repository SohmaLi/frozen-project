<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="product.image || '/placeholder-image.jpg'" :alt="product.name">
      <div class="product-badge" v-if="product.isNew">Mới</div>
    </div>
    
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-category">{{ getCategoryName(product.category) }}</p>
      <p class="product-price">{{ formatPrice(product.price) }}</p>
      <p class="product-description">{{ truncateDescription(product.description) }}</p>
      
      <div class="product-actions">
        <button 
          class="view-detail-button" 
          @click="viewDetail"
        >
          Xem chi tiết
        </button>
        <button 
          class="add-to-cart-button" 
          @click="addToCart"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['view-detail'],
  methods: {
    getCategoryName(category) {
      const categories = {
        'vegetables': 'Rau củ',
        'fruits': 'Trái cây',
        'meat': 'Thịt',
        'seafood': 'Hải sản'
      }
      return categories[category] || category
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(price)
    },
    
    truncateDescription(description) {
      if (!description) return ''
      return description.length > 100 
        ? description.substring(0, 100) + '...' 
        : description
    },
    
    viewDetail() {
      this.$emit('view-detail', this.product.id)
    },
    
    addToCart() {
      // TODO: Implement add to cart functionality
      console.log('Adding to cart:', this.product)
    }
  }
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #e74c3c;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
}

.product-info {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
  font-size: 1.3rem;
  font-weight: bold;
  line-height: 1.3;
}

.product-category {
  color: #7f8c8d;
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-price {
  color: #e74c3c;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 0 1rem 0;
}

.product-description {
  color: #666;
  line-height: 1.5;
  margin: 0 0 1.5rem 0;
  flex: 1;
}

.product-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
}

.view-detail-button,
.add-to-cart-button {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: bold;
  transition: background-color 0.3s;
}

.view-detail-button {
  background-color: #3498db;
  color: white;
}

.view-detail-button:hover {
  background-color: #2980b9;
}

.add-to-cart-button {
  background-color: #27ae60;
  color: white;
}

.add-to-cart-button:hover {
  background-color: #229954;
}

@media (max-width: 480px) {
  .product-actions {
    flex-direction: column;
  }
  
  .view-detail-button,
  .add-to-cart-button {
    width: 100%;
  }
}
</style>
