import { defineStore } from "pinia";
import { ref } from "vue";
import { productService } from "@/services/productService";

export const useProductStore = defineStore("product", () => {
  const products = ref([]);
  const loading = ref(false);
  const error = ref("");

  const fetchProducts = async () => {
    loading.value = true;
    error.value = "";
    try {
      const data = await productService.getProducts();
      products.value = data;
    } catch (err) {
      error.value = "Không thể tải danh sách sản phẩm";
      console.error("Error fetching products:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchProductById = async (id) => {
    loading.value = true;
    error.value = "";
    try {
      const data = await productService.getProductById(id);
      const existingIndex = products.value.findIndex((p) => p.id === data.id);
      if (existingIndex !== -1) {
        products.value[existingIndex] = data;
      } else {
        products.value.push(data);
      }
      return data;
    } catch (err) {
      error.value = "Không thể tải thông tin sản phẩm";
      console.error("Error fetching product:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const addProduct = async (productData) => {
    try {
      const data = await productService.createProduct(productData);
      products.value.push(data);
      return data;
    } catch (err) {
      error.value = "Không thể thêm sản phẩm";
      console.error("Error adding product:", err);
      throw err;
    }
  };

  const updateProduct = async (id, productData) => {
    try {
      const data = await productService.updateProduct(id, productData);
      const index = products.value.findIndex((p) => p.id === id);
      if (index !== -1) {
        products.value[index] = data;
      }
      return data;
    } catch (err) {
      error.value = "Không thể cập nhật sản phẩm";
      console.error("Error updating product:", err);
      throw err;
    }
  };

  const deleteProduct = async (id) => {
    try {
      await productService.deleteProduct(id);
      products.value = products.value.filter((p) => p.id !== id);
    } catch (err) {
      error.value = "Không thể xóa sản phẩm";
      console.error("Error deleting product:", err);
      throw err;
    }
  };

  const getProductById = (id) => {
    return products.value.find((p) => p.id === parseInt(id));
  };

  const clearError = () => {
    error.value = "";
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    fetchProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    clearError,
  };
});
