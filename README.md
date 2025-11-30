# Top Frozen - Frontend Application

Ứng dụng Frontend Vue.js cho hệ thống Top Frozen - quản lý sản phẩm đông lạnh.

## Cấu trúc dự án

```
top-frozen/
├── public/                 # Static files
├── src/
│   ├── assets/            # Static assets (images, styles)
│   │   └── styles/
│   │       └── main.scss  # Global styles
│   ├── components/        # Reusable Vue components
│   │   └── ProductCard.vue
│   ├── views/             # Page components
│   │   ├── Home.vue
│   │   ├── Products.vue
│   │   ├── ProductDetail.vue
│   │   └── About.vue
│   ├── router/            # Vue Router configuration
│   │   └── index.js
│   ├── stores/            # Pinia stores (state management)
│   │   └── productStore.js
│   ├── services/          # API services
│   │   └── productService.js
│   ├── utils/             # Utility functions
│   │   └── helpers.js
│   ├── App.vue            # Root component
│   └── main.js            # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

## Công nghệ sử dụng

- **Vue.js 3** - Frontend framework
- **Vue Router 4** - Client-side routing
- **Pinia** - State management
- **Axios** - HTTP client
- **Vite** - Build tool và dev server
- **SCSS** - CSS preprocessor

## Cài đặt và chạy dự án

### Yêu cầu hệ thống
- Node.js >= 16.0.0
- Yarn >= 1.22.0

### Cài đặt dependencies
```bash
yarn install
```

### Chạy development server
```bash
yarn dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

### Build cho production
```bash
yarn build
```

### Preview build
```bash
yarn preview
```

## Tính năng chính

### 1. Trang chủ (Home)
- Hero section với thông tin giới thiệu
- Các tính năng nổi bật của công ty
- Call-to-action buttons

### 2. Danh sách sản phẩm (Products)
- Hiển thị danh sách sản phẩm dạng grid
- Tìm kiếm sản phẩm theo tên
- Lọc sản phẩm theo danh mục
- Pagination (sẽ được implement sau)
- Responsive design

### 3. Chi tiết sản phẩm (ProductDetail)
- Hiển thị thông tin chi tiết sản phẩm
- Hình ảnh sản phẩm
- Thông số kỹ thuật
- Nút thêm vào giỏ hàng
- Nút yêu thích

### 4. Trang giới thiệu (About)
- Thông tin về công ty
- Sứ mệnh và giá trị
- Thông tin liên hệ

## Cấu trúc State Management

### Product Store (Pinia)
- `products`: Danh sách sản phẩm
- `loading`: Trạng thái loading
- `error`: Thông báo lỗi
- `fetchProducts()`: Lấy danh sách sản phẩm
- `fetchProductById()`: Lấy chi tiết sản phẩm
- `addProduct()`: Thêm sản phẩm mới
- `updateProduct()`: Cập nhật sản phẩm
- `deleteProduct()`: Xóa sản phẩm

## API Integration

### Product Service
- Tích hợp với REST API
- Error handling và retry logic
- Request/Response interceptors
- Mock data cho development

### Endpoints
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/:id` - Lấy chi tiết sản phẩm
- `POST /api/products` - Tạo sản phẩm mới
- `PUT /api/products/:id` - Cập nhật sản phẩm
- `DELETE /api/products/:id` - Xóa sản phẩm

## Responsive Design

- Mobile-first approach
- Breakpoints:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## Browser Support

- Chrome >= 88
- Firefox >= 85
- Safari >= 14
- Edge >= 88

## Development

### Code Style
- Sử dụng ESLint và Prettier
- Component naming: PascalCase
- File naming: PascalCase cho components, camelCase cho utilities

### Git Workflow
- Feature branches
- Pull request reviews
- Conventional commits

## Deployment

### Environment Variables
Tạo file `.env` từ `.env.example`:
```bash
cp .env.example .env
```

Cấu hình các biến môi trường:
- `VUE_APP_API_URL`: URL của API backend
- `VUE_APP_TITLE`: Tên ứng dụng
- `VUE_APP_VERSION`: Phiên bản ứng dụng

### Build và Deploy
```bash
yarn build
```

Files build sẽ được tạo trong thư mục `dist/`

## Troubleshooting

### Lỗi thường gặp

1. **Port đã được sử dụng**
   ```bash
   yarn dev --port 3001
   ```

2. **Dependencies conflicts**
   ```bash
   yarn install --force
   ```

3. **Build errors**
   ```bash
   yarn build --debug
   ```

## Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## License

MIT License - xem file LICENSE để biết thêm chi tiết.
