# Trang chủ (Home Page)

## 📍 Vị trí file
- **Component**: `src/views/Home.vue`
- **Route**: `/` (root path)
- **Router config**: `src/router/index.js`

## 🎯 Chức năng chính

### 1. Hero Section
- **Mô tả**: Khu vực banner chính với thông tin giới thiệu
- **Nội dung**:
  - Tiêu đề: "Chào mừng đến với Top Frozen"
  - Mô tả: "Khám phá các sản phẩm đông lạnh chất lượng cao"
  - Call-to-action button: "Xem sản phẩm" → chuyển đến `/products`

### 2. Features Section
- **Mô tả**: Hiển thị các tính năng nổi bật của công ty
- **Layout**: Grid 3 cột (responsive)
- **Nội dung**:
  - Chất lượng cao
  - Giao hàng nhanh
  - Giá cả hợp lý

## 🎨 Thiết kế

### Layout Structure
```html
<div class="home">
  <section class="hero">
    <div class="hero-content">
      <!-- Hero content -->
    </div>
  </section>
  
  <section class="features">
    <div class="container">
      <h2>Tại sao chọn Top Frozen?</h2>
      <div class="features-grid">
        <!-- Feature cards -->
      </div>
    </div>
  </section>
</div>
```

### CSS Classes
- `.hero`: Background gradient, padding, text alignment
- `.hero-content`: Centered content with max-width
- `.cta-button`: Primary button styling
- `.features`: Background color, padding
- `.features-grid`: CSS Grid layout
- `.feature-card`: Card styling with hover effects

## 📱 Responsive Design

### Breakpoints
- **Desktop** (>1024px): 3 cột features
- **Tablet** (768px-1024px): 2 cột features
- **Mobile** (<768px): 1 cột features

### Mobile Optimizations
- Font size giảm
- Padding điều chỉnh
- Button full-width trên mobile

## 🔧 Code Structure

### Template
```vue
<template>
  <div class="home">
    <!-- Hero section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Chào mừng đến với Top Frozen</h1>
        <p>Khám phá các sản phẩm đông lạnh chất lượng cao</p>
        <router-link to="/products" class="cta-button">
          Xem sản phẩm
        </router-link>
      </div>
    </section>
    
    <!-- Features section -->
    <section class="features">
      <!-- Feature cards -->
    </section>
  </div>
</template>
```

### Script
```vue
<script>
export default {
  name: 'Home'
}
</script>
```

### Styles
- Sử dụng SCSS
- CSS Grid cho layout
- CSS Variables cho colors
- Media queries cho responsive

## 🚀 Tương lai

### Planned Features
- [ ] Slider/Carousel cho hero images
- [ ] Animation effects
- [ ] Video background
- [ ] Testimonials section
- [ ] Newsletter signup

### Performance Optimizations
- [ ] Lazy loading cho images
- [ ] Preload critical resources
- [ ] Optimize CSS delivery

## 🐛 Known Issues

- Không có issues hiện tại

## 📝 Notes

- Component đơn giản, không có logic phức tạp
- Sử dụng router-link cho navigation
- Styling hoàn toàn responsive
- Có thể dễ dàng thêm animation với CSS/JS
