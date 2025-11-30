# Trang danh sách sản phẩm (Products Page)

## 📍 Vị trí file
- **Component**: `src/views/Products.vue`
- **Route**: `/products`
- **Router config**: `src/router/index.js`

## 🎯 Chức năng chính

### 1. Hiển thị danh sách sản phẩm
- **Layout**: Grid responsive (auto-fit, minmax 300px)
- **Data source**: Mock data từ `productService`
- **Loading state**: Hiển thị "Đang tải dữ liệu..."
- **Error handling**: Hiển thị lỗi và nút "Thử lại"

### 2. Tìm kiếm sản phẩm
- **Input**: Search box với placeholder "Tìm kiếm sản phẩm..."
- **Scope**: Tìm theo tên và mô tả sản phẩm
- **Real-time**: Debounced search (500ms delay)
- **Case-insensitive**: Không phân biệt hoa thường

### 3. Lọc sản phẩm
- **Dropdown**: Select box với các danh mục
- **Options**:
  - Tất cả danh mục
  - Rau củ (vegetables)
  - Trái cây (fruits)
  - Thịt (meat)
  - Hải sản (seafood)

### 4. Product Cards
- **Component**: `ProductCard.vue`
- **Thông tin hiển thị**:
  - Hình ảnh sản phẩm
  - Tên sản phẩm
  - Danh mục
  - Giá (format VND)
  - Mô tả (truncated)
  - Badge "Mới" (nếu có)
- **Actions**:
  - "Xem chi tiết" → chuyển đến `/products/:id`
  - "Thêm vào giỏ" → TODO

## 🎨 Thiết kế

### Layout Structure
```html
<div class="products">
  <div class="container">
    <h1>Danh sách sản phẩm</h1>
    
    <!-- Controls -->
    <div class="products-controls">
      <div class="search-box">
        <input v-model="searchQuery" />
      </div>
      <div class="filter-controls">
        <select v-model="selectedCategory" />
      </div>
    </div>
    
    <!-- Content -->
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Error message</div>
    <div v-else class="products-grid">
      <ProductCard v-for="product in filteredProducts" />
    </div>
  </div>
</div>
```

### CSS Classes
- `.products`: Background color, min-height
- `.container`: Max-width, margin auto, padding
- `.products-controls`: Flex layout, gap, responsive
- `.search-box`: Flex: 1, min-width 300px
- `.products-grid`: CSS Grid, auto-fit columns
- `.loading`, `.error`, `.no-products`: Centered text

## 📱 Responsive Design

### Breakpoints
- **Desktop** (>768px): 2 cột controls, grid products
- **Mobile** (<768px): 1 cột controls, 1 cột products

### Mobile Optimizations
- Controls stack vertically
- Search box full width
- Product cards full width
- Smaller font sizes

## 🔧 Code Structure

### Composition API Setup
```vue
<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'

export default {
  name: 'Products',
  components: { ProductCard },
  setup() {
    // Reactive data
    const searchQuery = ref('')
    const selectedCategory = ref('')
    const loading = ref(false)
    const error = ref('')
    
    // Store
    const productStore = useProductStore()
    
    // Computed
    const filteredProducts = computed(() => {
      // Filter logic
    })
    
    // Methods
    const fetchProducts = async () => {
      // API call logic
    }
    
    const viewProductDetail = (productId) => {
      // Navigation logic
    }
    
    // Lifecycle
    onMounted(() => {
      fetchProducts()
    })
    
    return {
      // Expose to template
    }
  }
}
</script>
```

### State Management
- **Store**: `useProductStore()` từ Pinia
- **State**: `products`, `loading`, `error`
- **Actions**: `fetchProducts()`, `fetchProductById()`

### Filtering Logic
```javascript
const filteredProducts = computed(() => {
  let products = productStore.products
  
  // Search filter
  if (searchQuery.value) {
    products = products.filter(product => 
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  // Category filter
  if (selectedCategory.value) {
    products = products.filter(product => 
      product.category === selectedCategory.value
    )
  }
  
  return products
})
```

## 🚀 Tương lai

### Planned Features
- [ ] Pagination
- [ ] Sorting (price, name, date)
- [ ] Price range filter
- [ ] Advanced filters
- [ ] Product comparison
- [ ] Wishlist functionality
- [ ] Bulk actions

### Performance Optimizations
- [ ] Virtual scrolling cho danh sách lớn
- [ ] Image lazy loading
- [ ] Search debouncing
- [ ] Caching strategies

## 🐛 Known Issues

- Không có issues hiện tại

## 📝 Notes

- Sử dụng Composition API
- Reactive filtering với computed properties
- Error handling đầy đủ
- Loading states cho UX tốt
- Responsive design hoàn chỉnh
