# Troubleshooting Guide

## 🚨 Lỗi thường gặp và cách khắc phục

### 1. Lỗi `process is not defined`

**Triệu chứng**: 
```
Uncaught ReferenceError: process is not defined
```

**Nguyên nhân**: Vite không tự động cung cấp biến `process.env`

**Cách khắc phục**:
```javascript
// vite.config.js
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  
  return {
    define: {
      "process.env": env,
    },
    // ... other config
  };
});
```

**Hoặc sử dụng**:
```javascript
// Thay vì process.env
const API_URL = import.meta.env.VUE_APP_API_URL
```

### 2. Lỗi `Port 3000 is in use`

**Triệu chứng**:
```
Port 3000 is in use, trying another one...
```

**Cách khắc phục**:
```bash
# Option 1: Kill process sử dụng port 3000
npx kill-port 3000

# Option 2: Sử dụng port khác
yarn dev --port 3001

# Option 3: Cấu hình port trong vite.config.js
server: {
  port: 3001,
  open: true,
}
```

### 3. Lỗi `Module not found`

**Triệu chứng**:
```
Module not found: Can't resolve '@/components/ProductCard'
```

**Nguyên nhân**: Alias path không được cấu hình đúng

**Cách khắc phục**:
```javascript
// vite.config.js
resolve: {
  alias: {
    "@": resolve(__dirname, "src"),
    "@components": resolve(__dirname, "src/components"),
    // ... other aliases
  },
}
```

### 4. Lỗi SCSS compilation

**Triệu chứng**:
```
DEPRECATION WARNING [legacy-js-api]: The legacy JS API is deprecated
```

**Cách khắc phục**:
```bash
# Cập nhật sass
yarn add -D sass@latest

# Hoặc downgrade
yarn add -D sass@1.32.13
```

### 5. Lỗi `Cannot read property of undefined`

**Triệu chứng**:
```
Cannot read property 'name' of undefined
```

**Nguyên nhân**: Truy cập property của object undefined

**Cách khắc phục**:
```javascript
// Sử dụng optional chaining
const productName = product?.name || 'N/A'

// Hoặc kiểm tra trước khi truy cập
if (product && product.name) {
  const productName = product.name
}
```

### 6. Lỗi `Failed to resolve component`

**Triệu chứng**:
```
Failed to resolve component: ProductCard
```

**Cách khắc phục**:
```vue
<script>
// Import component
import ProductCard from '@/components/ProductCard.vue'

export default {
  components: {
    ProductCard
  }
}
</script>
```

### 7. Lỗi `Cannot find module`

**Triệu chứng**:
```
Cannot find module 'pinia'
```

**Cách khắc phục**:
```bash
# Cài đặt dependencies
yarn install

# Hoặc cài đặt package cụ thể
yarn add pinia
```

## 🔧 Debugging Tips

### 1. Console Logging
```javascript
// Debug API calls
console.log('API Response:', response)

// Debug state changes
console.log('Products updated:', products.value)

// Debug route changes
console.log('Route changed to:', route.path)
```

### 2. Vue DevTools
- Cài đặt Vue DevTools extension
- Inspect component state
- Debug Pinia stores
- Monitor performance

### 3. Network Tab
- Kiểm tra API calls
- Xem request/response data
- Debug CORS issues

### 4. Browser Console
- Check JavaScript errors
- Debug CSS issues
- Monitor console warnings

## 🚀 Performance Issues

### 1. Slow Loading
**Nguyên nhân**: Large bundle size, unoptimized images

**Cách khắc phục**:
```javascript
// Lazy loading components
const LazyComponent = defineAsyncComponent(() => import('./Component.vue'))

// Image optimization
<img loading="lazy" :src="imageUrl" />
```

### 2. Memory Leaks
**Nguyên nhân**: Event listeners không được cleanup

**Cách khắc phục**:
```javascript
// Cleanup trong onUnmounted
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
```

### 3. Re-rendering Issues
**Nguyên nhân**: Computed properties không được cache

**Cách khắc phục**:
```javascript
// Sử dụng computed thay vì methods
const filteredProducts = computed(() => {
  return products.value.filter(p => p.category === selectedCategory.value)
})
```

## 🐛 Common Bugs

### 1. Infinite Loop
**Triệu chứng**: Component re-renders liên tục

**Nguyên nhân**: Dependency array trong watch/effect

**Cách khắc phục**:
```javascript
// Sai
watch(() => obj.value, () => {
  obj.value = newValue // Gây infinite loop
})

// Đúng
watch(() => obj.value, (newVal) => {
  if (newVal !== expectedValue) {
    obj.value = expectedValue
  }
})
```

### 2. State Not Updating
**Triệu chứng**: UI không cập nhật khi state thay đổi

**Cách khắc phục**:
```javascript
// Sử dụng reactive
const state = reactive({ count: 0 })

// Hoặc ref
const count = ref(0)
```

### 3. Router Navigation Issues
**Triệu chứng**: Không thể navigate giữa các trang

**Cách khắc phục**:
```javascript
// Sử dụng router.push
router.push('/products')

// Hoặc router-link
<router-link to="/products">Products</router-link>
```

## 📋 Checklist Debug

### Trước khi báo lỗi:
- [ ] Kiểm tra console errors
- [ ] Restart dev server
- [ ] Clear browser cache
- [ ] Kiểm tra dependencies
- [ ] Verify file paths
- [ ] Check component imports

### Khi báo lỗi:
- [ ] Mô tả chi tiết lỗi
- [ ] Screenshot error message
- [ ] Steps to reproduce
- [ ] Browser version
- [ ] Node.js version
- [ ] Console logs

## 🆘 Emergency Fixes

### 1. Reset to Working State
```bash
# Reset git changes
git checkout -- .

# Reinstall dependencies
rm -rf node_modules
yarn install

# Restart dev server
yarn dev
```

### 2. Quick Fixes
```bash
# Clear cache
yarn cache clean

# Update dependencies
yarn upgrade

# Check for updates
yarn outdated
```

### 3. Fallback Solutions
- Sử dụng mock data thay vì API
- Disable problematic features
- Use basic styling thay vì complex CSS

## 📞 Liên hệ hỗ trợ

Nếu vẫn gặp vấn đề:
1. Kiểm tra GitHub issues
2. Tạo issue mới với thông tin chi tiết
3. Liên hệ team development
4. Tham khảo Vue.js documentation
