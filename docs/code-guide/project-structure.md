# Cấu trúc dự án (Project Structure)

## 📁 Tổng quan cấu trúc

```
top-frozen/
├── public/                 # Static files
├── src/                   # Source code
│   ├── assets/           # Static assets
│   ├── components/       # Reusable components
│   ├── views/           # Page components
│   ├── router/          # Vue Router config
│   ├── stores/          # Pinia stores
│   ├── services/        # API services
│   ├── utils/           # Utility functions
│   ├── App.vue          # Root component
│   └── main.js          # Entry point
├── docs/                # Documentation
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── index.html           # HTML template
└── README.md            # Project overview
```

## 🎯 Chi tiết từng thư mục

### `/src` - Source Code
Thư mục chính chứa toàn bộ source code của ứng dụng.

### `/src/assets` - Static Assets
```
assets/
└── styles/
    └── main.scss        # Global styles và utilities
```

**Mục đích**: Chứa các file tĩnh như images, styles, fonts
**Quy tắc**: 
- Chỉ chứa file global
- Component-specific styles nên đặt trong component

### `/src/components` - Reusable Components
```
components/
└── ProductCard.vue      # Component hiển thị sản phẩm
```

**Mục đích**: Các component có thể tái sử dụng
**Quy tắc**:
- PascalCase naming
- Props và events rõ ràng
- Self-contained styling
- Documented props

### `/src/views` - Page Components
```
views/
├── Home.vue             # Trang chủ
├── Products.vue         # Danh sách sản phẩm
├── ProductDetail.vue    # Chi tiết sản phẩm
└── About.vue            # Trang giới thiệu
```

**Mục đích**: Các trang chính của ứng dụng
**Quy tắc**:
- Mỗi file = 1 trang
- Sử dụng Composition API
- Import components cần thiết
- Handle loading/error states

### `/src/router` - Vue Router
```
router/
└── index.js             # Router configuration
```

**Mục đích**: Cấu hình routing và navigation
**Quy tắc**:
- Lazy loading cho performance
- Route guards nếu cần
- Nested routes cho complex layouts

### `/src/stores` - Pinia Stores
```
stores/
└── productStore.js      # Product state management
```

**Mục đích**: Quản lý state toàn cục
**Quy tắc**:
- Mỗi store = 1 domain
- Sử dụng Composition API style
- Actions cho async operations
- Getters cho computed state

### `/src/services` - API Services
```
services/
└── productService.js    # Product API calls
```

**Mục đích**: Tách biệt API logic
**Quy tắc**:
- Axios configuration
- Error handling
- Request/response interceptors
- Mock data cho development

### `/src/utils` - Utility Functions
```
utils/
└── helpers.js           # Helper functions
```

**Mục đích**: Các function tiện ích
**Quy tắc**:
- Pure functions
- Well documented
- Unit testable
- Reusable across components

## 🔧 File cấu hình

### `package.json`
```json
{
  "name": "top-frozen-frontend",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.3.4",
    "vue-router": "^4.2.4",
    "axios": "^1.5.0",
    "pinia": "^2.1.6"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^4.3.4",
    "vite": "^4.4.9",
    "sass": "^1.66.1"
  }
}
```

### `vite.config.js`
```javascript
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  
  return {
    plugins: [vue()],
    define: {
      "process.env": env,
    },
    resolve: {
      alias: {
        "@": resolve(__dirname, "src"),
        "@components": resolve(__dirname, "src/components"),
        // ... other aliases
      },
    },
    server: {
      port: 3000,
      open: true,
    },
  };
});
```

## 📋 Naming Conventions

### Files và Folders
- **Components**: PascalCase (`ProductCard.vue`)
- **Views**: PascalCase (`Home.vue`)
- **Stores**: camelCase (`productStore.js`)
- **Services**: camelCase (`productService.js`)
- **Utils**: camelCase (`helpers.js`)
- **Folders**: kebab-case (`product-detail/`)

### Variables và Functions
- **Variables**: camelCase (`productName`)
- **Functions**: camelCase (`fetchProducts`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Props**: camelCase (`productId`)

### CSS Classes
- **BEM Methodology**: `.block__element--modifier`
- **Utility classes**: `.text-center`, `.mb-2`
- **Component classes**: `.product-card`, `.product-card__title`

## 🚀 Best Practices

### 1. Component Organization
- Mỗi component trong file riêng
- Props validation với TypeScript (future)
- Emit events rõ ràng
- Scoped styles

### 2. State Management
- Sử dụng Pinia cho global state
- Local state với ref/reactive
- Computed cho derived state
- Actions cho async operations

### 3. API Integration
- Service layer pattern
- Error handling centralized
- Loading states
- Mock data cho development

### 4. Styling
- SCSS cho advanced features
- CSS Variables cho theming
- Mobile-first responsive
- Utility classes

### 5. Performance
- Lazy loading components
- Image optimization
- Bundle splitting
- Tree shaking

## 🔄 Development Workflow

### 1. Tạo component mới
```bash
# Tạo file component
touch src/components/NewComponent.vue

# Cấu trúc cơ bản
<template>
  <div class="new-component">
    <!-- Template content -->
  </div>
</template>

<script>
export default {
  name: 'NewComponent',
  // Component logic
}
</script>

<style scoped>
.new-component {
  /* Component styles */
}
</style>
```

### 2. Thêm route mới
```javascript
// src/router/index.js
{
  path: '/new-page',
  name: 'NewPage',
  component: () => import('@/views/NewPage.vue')
}
```

### 3. Tạo store mới
```javascript
// src/stores/newStore.js
import { defineStore } from 'pinia'

export const useNewStore = defineStore('new', () => {
  // Store logic
})
```

## 📝 Notes

- Cấu trúc scalable và maintainable
- Tuân thủ Vue.js best practices
- Ready for TypeScript migration
- Easy to add new features
- Clear separation of concerns
