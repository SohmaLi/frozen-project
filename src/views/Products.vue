<template>
  <div class="products">
    <div class="container">
      <h1>Danh sách sản phẩm</h1>
      
      <div class="products-controls">
        <div class="search-box">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Tìm kiếm sản phẩm..."
            class="search-input"
          >
        </div>
        <div class="filter-controls">
          <select v-model="selectedCategory" class="filter-select">
            <option value="">Tất cả danh mục</option>
            <option value="vegetables">Rau củ</option>
            <option value="fruits">Trái cây</option>
            <option value="meat">Thịt</option>
            <option value="seafood">Hải sản</option>
          </select>
        </div>
      </div>
      
      <div v-if="loading" class="loading">
        <p>Đang tải dữ liệu...</p>
      </div>
      
      <div v-else-if="error" class="error">
        <p>{{ error }}</p>
        <button @click="fetchProducts" class="retry-button">Thử lại</button>
      </div>
      
      <div v-else class="products-grid">
        <ProductCard 
          v-for="product in filteredProducts" 
          :key="product.id"
          :product="product"
          @view-detail="viewProductDetail"
        />
      </div>
      
      <div v-if="filteredProducts.length === 0 && !loading" class="no-products">
        <p>Không tìm thấy sản phẩm nào</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'

export default {
  name: 'Products',
  components: {
    ProductCard
  },
  setup() {
    const router = useRouter()
    const productStore = useProductStore()
    
    const searchQuery = ref('')
    const selectedCategory = ref('')
    const loading = ref(false)
    const error = ref('')
    
    const filteredProducts = computed(() => {
      let products = productStore.products
      
      if (searchQuery.value) {
        products = products.filter(product => 
          product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        )
      }
      
      if (selectedCategory.value) {
        products = products.filter(product => 
          product.category === selectedCategory.value
        )
      }
      
      return products
    })
    
    const fetchProducts = async () => {
      loading.value = true
      error.value = ''
      try {
        await productStore.fetchProducts()
      } catch (err) {
        error.value = 'Không thể tải danh sách sản phẩm'
        console.error('Error fetching products:', err)
      } finally {
        loading.value = false
      }
    }
    
    const viewProductDetail = (productId) => {
      router.push(`/products/${productId}`)
    }
    
    onMounted(() => {
      fetchProducts()
    })
    
    return {
      searchQuery,
      selectedCategory,
      loading,
      error,
      filteredProducts,
      fetchProducts,
      viewProductDetail
    }
  }
}
</script>

<style scoped>
.products {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.products h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
  font-size: 2.5rem;
}

.products-controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  min-width: 300px;
}

.search-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
}

.filter-controls {
  min-width: 200px;
}

.filter-select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  background-color: white;
}

.loading, .error, .no-products {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
}

.error {
  color: #e74c3c;
}

.retry-button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 1rem;
}

.retry-button:hover {
  background-color: #2980b9;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .products-controls {
    flex-direction: column;
  }
  
  .search-box, .filter-controls {
    min-width: 100%;
  }
}
</style>
