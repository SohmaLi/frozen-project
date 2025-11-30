import axios from "axios";

// Base configuration for API calls
const API_BASE_URL = process.env.VUE_APP_API_URL || "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for adding auth tokens
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || "Có lỗi xảy ra từ server";
      throw new Error(message);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error("Không thể kết nối đến server");
    } else {
      // Something else happened
      throw new Error("Có lỗi xảy ra khi thực hiện yêu cầu");
    }
  }
);

export const productService = {
  // Get all products with optional filters
  async getProducts(filters = {}) {
    try {
      const params = new URLSearchParams();

      if (filters.category) params.append("category", filters.category);
      if (filters.search) params.append("search", filters.search);
      if (filters.minPrice) params.append("minPrice", filters.minPrice);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      if (filters.sortBy) params.append("sortBy", filters.sortBy);
      if (filters.sortOrder) params.append("sortOrder", filters.sortOrder);
      if (filters.page) params.append("page", filters.page);
      if (filters.limit) params.append("limit", filters.limit);

      const response = await apiClient.get(`/products?${params.toString()}`);
      return response.data || response;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  },

  // Get single product by ID
  async getProductById(id) {
    try {
      const response = await apiClient.get(`/products/${id}`);
      return response.data || response;
    } catch (error) {
      console.error("Error fetching product:", error);
      throw error;
    }
  },

  // Create new product
  async createProduct(productData) {
    try {
      const response = await apiClient.post("/products", productData);
      return response.data || response;
    } catch (error) {
      console.error("Error creating product:", error);
      throw error;
    }
  },

  // Update existing product
  async updateProduct(id, productData) {
    try {
      const response = await apiClient.put(`/products/${id}`, productData);
      return response.data || response;
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },

  // Delete product
  async deleteProduct(id) {
    try {
      await apiClient.delete(`/products/${id}`);
      return true;
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  },

  // Get product categories
  async getCategories() {
    try {
      const response = await apiClient.get("/products/categories");
      return response.data || response;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  // Search products
  async searchProducts(query, filters = {}) {
    try {
      const searchFilters = { ...filters, search: query };
      return await this.getProducts(searchFilters);
    } catch (error) {
      console.error("Error searching products:", error);
      throw error;
    }
  },
};

// Mock data for development/testing when API is not available
export const mockProductData = [
  {
    id: 1,
    name: "Cà rốt đông lạnh",
    category: "vegetables",
    price: 25000,
    description:
      "Cà rốt tươi ngon được đông lạnh để giữ nguyên hương vị và dinh dưỡng",
    image: "https://via.placeholder.com/300x200?text=Carrot",
    weight: "500g",
    expiryDate: "12 tháng",
    origin: "Việt Nam",
    storage: "Bảo quản ở -18°C",
    isNew: true,
  },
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
    isNew: false,
  },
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
    isNew: true,
  },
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
    isNew: false,
  },
  {
    id: 5,
    name: "Bông cải xanh đông lạnh",
    category: "vegetables",
    price: 35000,
    description:
      "Bông cải xanh giàu vitamin được đông lạnh để bảo quản dinh dưỡng",
    image: "https://via.placeholder.com/300x200?text=Broccoli",
    weight: "400g",
    expiryDate: "10 tháng",
    origin: "Lâm Đồng",
    storage: "Bảo quản ở -18°C",
    isNew: true,
  },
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
    isNew: false,
  },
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
    isNew: true,
  },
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
    isNew: false,
  },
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
    isNew: false,
  },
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
    isNew: true,
  },
];

// Use mock data for development (no API calls)
const useMockData = true;

if (useMockData) {
  // Override all service methods to use mock data
  productService.getProducts = async (filters = {}) => {
    console.log("Using mock data for products");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredData = [...mockProductData];

    // Apply filters
    if (filters.category) {
      filteredData = filteredData.filter(
        (item) => item.category === filters.category
      );
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredData = filteredData.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm) ||
          item.description.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.minPrice) {
      filteredData = filteredData.filter(
        (item) => item.price >= filters.minPrice
      );
    }

    if (filters.maxPrice) {
      filteredData = filteredData.filter(
        (item) => item.price <= filters.maxPrice
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      filteredData.sort((a, b) => {
        const aVal = a[filters.sortBy];
        const bVal = b[filters.sortBy];

        if (filters.sortOrder === "desc") {
          return bVal > aVal ? 1 : -1;
        }
        return aVal > bVal ? 1 : -1;
      });
    }

    return filteredData;
  };

  productService.getProductById = async (id) => {
    console.log("Using mock data for product detail");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const product = mockProductData.find((p) => p.id === parseInt(id));
    if (!product) {
      throw new Error("Product not found");
    }
    return product;
  };

  productService.createProduct = async (productData) => {
    console.log("Using mock data for create product");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newProduct = {
      id: Math.max(...mockProductData.map((p) => p.id)) + 1,
      ...productData,
      createdAt: new Date().toISOString(),
    };

    mockProductData.push(newProduct);
    return newProduct;
  };

  productService.updateProduct = async (id, productData) => {
    console.log("Using mock data for update product");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const index = mockProductData.findIndex((p) => p.id === parseInt(id));
    if (index === -1) {
      throw new Error("Product not found");
    }

    mockProductData[index] = {
      ...mockProductData[index],
      ...productData,
      updatedAt: new Date().toISOString(),
    };

    return mockProductData[index];
  };

  productService.deleteProduct = async (id) => {
    console.log("Using mock data for delete product");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const index = mockProductData.findIndex((p) => p.id === parseInt(id));
    if (index === -1) {
      throw new Error("Product not found");
    }

    mockProductData.splice(index, 1);
    return true;
  };

  productService.getCategories = async () => {
    console.log("Using mock data for categories");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const categories = [
      { id: "vegetables", name: "Rau củ", count: 1 },
      { id: "fruits", name: "Trái cây", count: 1 },
      { id: "meat", name: "Thịt", count: 1 },
      { id: "seafood", name: "Hải sản", count: 1 },
    ];

    return categories;
  };

  productService.searchProducts = async (query, filters = {}) => {
    console.log("Using mock data for search products");
    return await productService.getProducts({ ...filters, search: query });
  };
}
