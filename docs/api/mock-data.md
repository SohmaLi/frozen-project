# Mock Data System

## 📍 Vị trí file
- **File**: `src/services/productService.js`
- **Export**: `mockProductData`
- **Usage**: Development và testing

## 🎯 Mục đích

Mock data system được thiết kế để:
- Phát triển frontend mà không cần backend
- Testing các chức năng UI
- Demo và presentation
- Mô phỏng API responses

## 📊 Cấu trúc dữ liệu

### Product Object Schema
```javascript
{
  id: number,              // Unique identifier
  name: string,            // Product name
  category: string,        // Category key
  price: number,           // Price in VND
  description: string,     // Product description
  image: string,           // Image URL
  weight: string,          // Product weight
  expiryDate: string,      // Expiry information
  origin: string,          // Origin country/region
  storage: string,         // Storage instructions
  isNew: boolean           // New product flag
}
```

### Categories
```javascript
const categories = {
  'vegetables': 'Rau củ',
  'fruits': 'Trái cây', 
  'meat': 'Thịt',
  'seafood': 'Hải sản'
}
```

## 📋 Danh sách sản phẩm mock

### 1. Cà rốt đông lạnh
```javascript
{
  id: 1,
  name: "Cà rốt đông lạnh",
  category: "vegetables",
  price: 25000,
  description: "Cà rốt tươi ngon được đông lạnh để giữ nguyên hương vị và dinh dưỡng",
  image: "https://via.placeholder.com/300x200?text=Carrot",
  weight: "500g",
  expiryDate: "12 tháng",
  origin: "Việt Nam",
  storage: "Bảo quản ở -18°C",
  isNew: true
}
```

### 2. Dâu tây đông lạnh
```javascript
{
  id: 2,
  name: "Dâu tây đông lạnh",
  category: "fruits",
  price: 45000,
  description: "Dâu tây ngọt ngào được đông lạnh ngay sau khi thu hoạch",
  image: "https://via.placeholder.com/300x200?text=Strawberry",
  weight: "300g",
  expiryDate: "18 tháng",
  origin: "Đà Lạt",
  storage: "Bảo quản ở -18°C",
  isNew: false
}
```

### 3. Thịt bò đông lạnh
```javascript
{
  id: 3,
  name: "Thịt bò đông lạnh",
  category: "meat",
  price: 120000,
  description: "Thịt bò chất lượng cao được đông lạnh để giữ nguyên độ tươi",
  image: "https://via.placeholder.com/300x200?text=Beef",
  weight: "1kg",
  expiryDate: "6 tháng",
  origin: "Australia",
  storage: "Bảo quản ở -18°C",
  isNew: true
}
```

### 4. Tôm sú đông lạnh
```javascript
{
  id: 4,
  name: "Tôm sú đông lạnh",
  category: "seafood",
  price: 85000,
  description: "Tôm sú tươi ngon được đông lạnh ngay sau khi đánh bắt",
  image: "https://via.placeholder.com/300x200?text=Shrimp",
  weight: "500g",
  expiryDate: "12 tháng",
  origin: "Cà Mau",
  storage: "Bảo quản ở -18°C",
  isNew: false
}
```

### 5. Bông cải xanh đông lạnh
```javascript
{
  id: 5,
  name: "Bông cải xanh đông lạnh",
  category: "vegetables",
  price: 35000,
  description: "Bông cải xanh giàu vitamin được đông lạnh để bảo quản dinh dưỡng",
  image: "https://via.placeholder.com/300x200?text=Broccoli",
  weight: "400g",
  expiryDate: "10 tháng",
  origin: "Lâm Đồng",
  storage: "Bảo quản ở -18°C",
  isNew: true
}
```

### 6. Xoài đông lạnh
```javascript
{
  id: 6,
  name: "Xoài đông lạnh",
  category: "fruits",
  price: 55000,
  description: "Xoài chín ngọt được đông lạnh để giữ nguyên hương vị",
  image: "https://via.placeholder.com/300x200?text=Mango",
  weight: "600g",
  expiryDate: "15 tháng",
  origin: "Cần Thơ",
  storage: "Bảo quản ở -18°C",
  isNew: false
}
```

### 7. Thịt heo đông lạnh
```javascript
{
  id: 7,
  name: "Thịt heo đông lạnh",
  category: "meat",
  price: 95000,
  description: "Thịt heo tươi ngon được đông lạnh để bảo quản chất lượng",
  image: "https://via.placeholder.com/300x200?text=Pork",
  weight: "800g",
  expiryDate: "8 tháng",
  origin: "Việt Nam",
  storage: "Bảo quản ở -18°C",
  isNew: true
}
```

### 8. Cá hồi đông lạnh
```javascript
{
  id: 8,
  name: "Cá hồi đông lạnh",
  category: "seafood",
  price: 180000,
  description: "Cá hồi tươi ngon được đông lạnh ngay sau khi đánh bắt",
  image: "https://via.placeholder.com/300x200?text=Salmon",
  weight: "1.2kg",
  expiryDate: "9 tháng",
  origin: "Na Uy",
  storage: "Bảo quản ở -18°C",
  isNew: false
}
```

### 9. Khoai tây đông lạnh
```javascript
{
  id: 9,
  name: "Khoai tây đông lạnh",
  category: "vegetables",
  price: 20000,
  description: "Khoai tây tươi ngon được đông lạnh để bảo quản lâu dài",
  image: "https://via.placeholder.com/300x200?text=Potato",
  weight: "1kg",
  expiryDate: "14 tháng",
  origin: "Đà Lạt",
  storage: "Bảo quản ở -18°C",
  isNew: false
}
```

### 10. Chuối đông lạnh
```javascript
{
  id: 10,
  name: "Chuối đông lạnh",
  category: "fruits",
  price: 30000,
  description: "Chuối chín ngọt được đông lạnh để giữ nguyên hương vị",
  image: "https://via.placeholder.com/300x200?text=Banana",
  weight: "500g",
  expiryDate: "12 tháng",
  origin: "Bến Tre",
  storage: "Bảo quản ở -18°C",
  isNew: true
}
```

## 🔧 Cách sử dụng

### 1. Import mock data
```javascript
import { mockProductData } from '@/services/productService'
```

### 2. Sử dụng trong component
```javascript
// Trong setup()
const products = ref(mockProductData)

// Hoặc sử dụng store
const productStore = useProductStore()
await productStore.fetchProducts() // Sẽ sử dụng mock data
```

### 3. Filtering và searching
```javascript
// Filter by category
const vegetables = mockProductData.filter(p => p.category === 'vegetables')

// Search by name
const searchResults = mockProductData.filter(p => 
  p.name.toLowerCase().includes('cà rốt')
)

// Filter by price range
const expensiveProducts = mockProductData.filter(p => p.price > 100000)
```

## 🚀 Mock API Functions

### getProducts(filters)
```javascript
// Simulate API call với filters
const filteredData = mockProductData.filter(product => {
  if (filters.category && product.category !== filters.category) return false
  if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) return false
  if (filters.minPrice && product.price < filters.minPrice) return false
  if (filters.maxPrice && product.price > filters.maxPrice) return false
  return true
})
```

### getProductById(id)
```javascript
// Tìm product theo ID
const product = mockProductData.find(p => p.id === parseInt(id))
if (!product) {
  throw new Error('Product not found')
}
return product
```

### getCategories()
```javascript
// Trả về danh sách categories
const categories = [
  { id: 'vegetables', name: 'Rau củ', count: 3 },
  { id: 'fruits', name: 'Trái cây', count: 3 },
  { id: 'meat', name: 'Thịt', count: 2 },
  { id: 'seafood', name: 'Hải sản', count: 2 }
]
```

## 📝 Notes

- Mock data được thiết kế realistic
- Có đầy đủ thông tin cần thiết cho UI
- Dễ dàng mở rộng và thay đổi
- Compatible với API schema tương lai
- Placeholder images cho development
