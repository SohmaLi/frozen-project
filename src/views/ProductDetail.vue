<template>
  <div class="product-detail">
    <div class="container">
      <div v-if="loading" class="loading">
        <p>Đang tải thông tin sản phẩm...</p>
      </div>
      
      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
        <button @click="fetchProduct" class="retry-button">Thử lại</button>
        <router-link to="/products" class="back-button">Quay lại danh sách</router-link>
      </div>
      
      <div v-else-if="product" class="product-content">
        <button @click="goBack" class="back-button">← Quay lại</button>
        
        <div class="product-info">
          <div class="product-image">
            <img :src="product.image || '/placeholder-image.jpg'" :alt="product.name">
          </div>
          
          <div class="product-details">
            <h1>{{ product.name }}</h1>
            <p class="product-category">{{ getCategoryName(product.category) }}</p>
            <p class="product-price">{{ formatPrice(product.price) }}</p>
            <p class="product-description">{{ product.description }}</p>
            
            <div class="product-specs">
              <h3>Thông số kỹ thuật</h3>
              <ul>
                <li><strong>Trọng lượng:</strong> {{ product.weight || 'N/A' }}</li>
                <li><strong>Hạn sử dụng:</strong> {{ product.expiryDate || 'N/A' }}</li>
                <li><strong>Xuất xứ:</strong> {{ product.origin || 'N/A' }}</li>
                <li><strong>Bảo quản:</strong> {{ product.storage || 'N/A' }}</li>
              </ul>
            </div>
            
            <div class="product-actions">
              <button class="add-to-cart-button" @click="addToCart">
                Thêm vào giỏ hàng
              </button>
              <button class="favorite-button" @click="toggleFavorite">
                {{ isFavorite ? '❤️' : '🤍' }} Yêu thích
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'

export default {
  name: 'ProductDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const productStore = useProductStore()
    
    const loading = ref(false)
    const error = ref('')
    const isFavorite = ref(false)
    
    const product = computed(() => {
      return productStore.products.find(p => p.id === parseInt(route.params.id))
    })
    
    const fetchProduct = async () => {
      loading.value = true
      error.value = ''
      try {
        await productStore.fetchProductById(route.params.id)
      } catch (err) {
        error.value = 'Không thể tải thông tin sản phẩm'
        console.error('Error fetching product:', err)
      } finally {
        loading.value = false
      }
    }
    
    const goBack = () => {
      router.go(-1)
    }
    
    const getCategoryName = (category) => {
      const categories = {
        'vegetables': 'Rau củ',
        'fruits': 'Trái cây',
        'meat': 'Thịt',
        'seafood': 'Hải sản'
      }
      return categories[category] || category
    }
    
    const formatPrice = (price) => {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(price)
    }
    
    const addToCart = () => {
      // TODO: Implement add to cart functionality
      console.log('Adding to cart:', product.value)
    }
    
    const toggleFavorite = () => {
      isFavorite.value = !isFavorite.value
      // TODO: Implement favorite functionality
    }
    
    onMounted(() => {
      if (!product.value) {
        fetchProduct()
      }
    })
    
    return {
      loading,
      error,
      product,
      isFavorite,
      fetchProduct,
      goBack,
      getCategoryName,
      formatPrice,
      addToCart,
      toggleFavorite
    }
  }
}
</script>

<style scoped>
.product-detail {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.loading, .error {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
}

.error {
  color: #e74c3c;
}

.retry-button, .back-button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  margin: 0.5rem;
  text-decoration: none;
  display: inline-block;
}

.retry-button:hover, .back-button:hover {
  background-color: #2980b9;
}

.product-content {
  background: white;
  border-radius: 10px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.product-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-top: 1rem;
}

.product-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 10px;
}

.product-details h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
}

.product-category {
  color: #7f8c8d;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.product-price {
  color: #e74c3c;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.product-description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.product-specs {
  margin-bottom: 2rem;
}

.product-specs h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.product-specs ul {
  list-style: none;
  padding: 0;
}

.product-specs li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.product-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.add-to-cart-button, .favorite-button {
  padding: 1rem 2rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.3s;
}

.add-to-cart-button {
  background-color: #27ae60;
  color: white;
  flex: 1;
  min-width: 200px;
}

.add-to-cart-button:hover {
  background-color: #229954;
}

.favorite-button {
  background-color: #ecf0f1;
  color: #2c3e50;
  border: 2px solid #bdc3c7;
}

.favorite-button:hover {
  background-color: #d5dbdb;
}

@media (max-width: 768px) {
  .product-info {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .product-actions {
    flex-direction: column;
  }
  
  .add-to-cart-button, .favorite-button {
    width: 100%;
  }
}
</style>
