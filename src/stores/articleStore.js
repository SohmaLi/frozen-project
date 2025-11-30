import { defineStore } from "pinia";
import { ref } from "vue";
import { articleService } from "@/services/articleService";

export const useArticleStore = defineStore("article", () => {
  const articles = ref([]);
  const loading = ref(false);
  const error = ref("");

  const fetchArticles = async () => {
    loading.value = true;
    error.value = "";
    try {
      const data = await articleService.getArticles();
      articles.value = data;
    } catch (err) {
      error.value = "Failed to load articles";
      console.error("Error fetching articles:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchArticleById = async (id) => {
    loading.value = true;
    error.value = "";
    try {
      const data = await articleService.getArticleById(id);
      const existingIndex = articles.value.findIndex((a) => a.id === data.id);
      if (existingIndex !== -1) {
        articles.value[existingIndex] = data;
      } else {
        articles.value.push(data);
      }
      return data;
    } catch (err) {
      error.value = "Failed to load article";
      console.error("Error fetching article:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const addArticle = async (articleData) => {
    try {
      const data = await articleService.createArticle(articleData);
      articles.value.push(data);
      return data;
    } catch (err) {
      error.value = "Failed to create article";
      console.error("Error creating article:", err);
      throw err;
    }
  };

  const updateArticle = async (id, articleData) => {
    try {
      const data = await articleService.updateArticle(id, articleData);
      const index = articles.value.findIndex((a) => a.id === id);
      if (index !== -1) {
        articles.value[index] = data;
      }
      return data;
    } catch (err) {
      error.value = "Failed to update article";
      console.error("Error updating article:", err);
      throw err;
    }
  };

  const deleteArticle = async (id) => {
    try {
      await articleService.deleteArticle(id);
      articles.value = articles.value.filter((a) => a.id !== id);
    } catch (err) {
      error.value = "Failed to delete article";
      console.error("Error deleting article:", err);
      throw err;
    }
  };

  const getArticleById = (id) => {
    return articles.value.find((a) => a.id === parseInt(id));
  };

  const clearError = () => {
    error.value = "";
  };

  return {
    articles,
    loading,
    error,
    fetchArticles,
    fetchArticleById,
    addArticle,
    updateArticle,
    deleteArticle,
    getArticleById,
    clearError,
  };
});
