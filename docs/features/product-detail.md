# Trang chi tiết sản phẩm (Product Detail)

## 📍 Vị trí file
- **Component**: `src/views/ProductDetail.vue`
- **Route**: `/products/:id`
- **Router config**: `src/router/index.js`

## 🎯 Chức năng chính

### 1. Hiển thị thông tin sản phẩm
- **Data source**: Mock data từ `productService.getProductById()`
- **Loading state**: "Đang tải thông tin sản phẩm..."
- **Error handling**: Hiển thị lỗi và nút "Thử lại"

### 2. Thông tin sản phẩm
- **Hình ảnh**: Placeholder image hoặc URL từ API
- **Tên sản phẩm**: Title chính
- **Danh mục**: Category với tên tiếng Việt
- **Giá**: Format VND currency
- **Mô tả**: Mô tả chi tiết sản phẩm

### 3. Thông số kỹ thuật
- **Trọng lượng**: Weight của sản phẩm
- **Hạn sử dụng**: Expiry date
- **Xuất xứ**: Origin country/region
- **Bảo quản**: Storage instructions

### 4. Actions
- **"Thêm vào giỏ hàng"**: TODO - chức năng giỏ hàng
- **"Yêu thích"**: Toggle favorite state (local)
- **"Quay lại"**: Browser back navigation

## 🎨 Thiết kế

### Layout Structure
```html
<div class="product-detail">
  <div class="container">
    <!-- Loading/Error states -->
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Error message</div>
    
    <!-- Product content -->
    <div v-else-if="product" class="product-content">
      <button @click="goBack">← Quay lại</button>
      
      <div class="product-info">
        <div class="product-image">
          <img :src="product.image" :alt="product.name" />
        </div>
        
        <div class="product-details">
          <h1>{{ product.name }}</h1>
          <p class="product-category">{{ getCategoryName(product.category) }}</p>
          <p class="product-price">{{ formatPrice(product.price) }}</p>
          <p class="product-description">{{ product.description }}</p>
          
          <!-- Specifications -->
          <div class="product-specs">
            <h3>Thông số kỹ thuật</h3>
            <ul>
              <li><strong>Trọng lượng:</strong> {{ product.weight }}</li>
              <li><strong>Hạn sử dụng:</strong> {{ product.expiryDate }}</li>
              <li><strong>Xuất xứ:</strong> {{ product.origin }}</li>
              <li><strong>Bảo quản:</strong> {{ product.storage }}</li>
            </ul>
          </div>
          
          <!-- Actions -->
          <div class="product-actions">
            <button class="add-to-cart-button">Thêm vào giỏ hàng</button>
            <button class="favorite-button">🤍 Yêu thích</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### CSS Classes
- `.product-detail`: Background, min-height
- `.product-content`: White background, border-radius, shadow
- `.product-info`: CSS Grid 2 columns
- `.product-image`: Image styling, border-radius
- `.product-details`: Typography, spacing
- `.product-specs`: List styling, borders
- `.product-actions`: Flex layout, button styling

## 📱 Responsive Design

### Breakpoints
- **Desktop** (>768px): 2 cột (image + details)
- **Mobile** (<768px): 1 cột (stacked)

### Mobile Optimizations
- Single column layout
- Full-width buttons
- Smaller font sizes
- Adjusted spacing

## 🔧 Code Structure

### Composition API Setup
```vue
<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'

export default {
  name: 'ProductDetail',
  setup() {
    // Route params
    const route = useRoute()
    const router = useRouter()
    
    // Store
    const productStore = useProductStore()
    
    // Reactive data
    const loading = ref(false)
    const error = ref('')
    const isFavorite = ref(false)
    
    // Computed
    const product = computed(() => {
      return productStore.products.find(p => p.id === parseInt(route.params.id))
    })
    
    // Methods
    const fetchProduct = async () => {
      // API call logic
    }
    
    const goBack = () => {
      router.go(-1)
    }
    
    const getCategoryName = (category) => {
      // Category mapping logic
    }
    
    const formatPrice = (price) => {
      // Price formatting logic
    }
    
    const addToCart = () => {
      // TODO: Cart functionality
    }
    
    const toggleFavorite = () => {
      // TODO: Favorite functionality
    }
    
    // Lifecycle
    onMounted(() => {
      if (!product.value) {
        fetchProduct()
      }
    })
    
    return {
      // Expose to template
    }
  }
}
</script>
```

### Data Flow
1. **Route params**: Lấy ID từ URL
2. **Store check**: Kiểm tra product có trong store không
3. **API call**: Nếu chưa có, gọi API
4. **Display**: Hiển thị thông tin sản phẩm

### Helper Functions
- `getCategoryName()`: Chuyển đổi category key thành tên tiếng Việt
- `formatPrice()`: Format giá tiền VND
- `goBack()`: Navigation quay lại

## 🚀 Tương lai

### Planned Features
- [ ] Image gallery/slider
- [ ] Related products
- [ ] Reviews và ratings
- [ ] Social sharing
- [ ] Zoom image functionality
- [ ] Add to wishlist
- [ ] Quantity selector
- [ ] Product variants (size, color)

### Performance Optimizations
- [ ] Image lazy loading
- [ ] Preload related products
- [ ] Cache product data
- [ ] Optimize image sizes

## 🐛 Known Issues

- Không có issues hiện tại

## 📝 Notes

- Sử dụng route params để lấy product ID
- Fallback API call nếu product chưa có trong store
- Error handling đầy đủ
- Responsive design hoàn chỉnh
- Ready for cart integration
