<template>
  <div class="articles">
    <div class="articles-header">
      <h1>Latest Articles</h1>
      <p>Discover tips, guides, and insights about frozen food and healthy living</p>
    </div>

    <!-- Search and Filter -->
    <div class="articles-controls">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search articles..."
          class="search-input"
        >
      </div>
      <div class="filter-controls">
        <select v-model="selectedCategory" class="filter-select">
          <option value="">All Categories</option>
          <option value="tips">Tips & Tricks</option>
          <option value="recipes">Recipes</option>
          <option value="health">Health & Nutrition</option>
          <option value="storage">Storage Guide</option>
        </select>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <i class="fas fa-spinner fa-spin"></i>
      <p>Loading articles...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error">
      <i class="fas fa-exclamation-triangle"></i>
      <p>{{ error }}</p>
      <button @click="fetchArticles" class="retry-button">
        <i class="fas fa-redo"></i> Try Again
      </button>
    </div>

    <!-- Articles Grid -->
    <div v-else class="articles-grid">
      <article 
        v-for="article in filteredArticles" 
        :key="article.id"
        class="article-card"
        @click="viewArticle(article.id)"
      >
        <div class="article-image">
          <img :src="article.image" :alt="article.title">
          <div class="article-category">{{ article.category }}</div>
          <div class="article-date">
            <i class="fas fa-calendar"></i>
            {{ formatDate(article.publishedAt) }}
          </div>
        </div>
        
        <div class="article-content">
          <h3 class="article-title">{{ article.title }}</h3>
          <p class="article-excerpt">{{ article.excerpt }}</p>
          
          <div class="article-meta">
            <div class="article-author">
              <i class="fas fa-user"></i>
              <span>{{ article.author }}</span>
            </div>
            <div class="article-stats">
              <span class="read-time">
                <i class="fas fa-clock"></i>
                {{ article.readTime }} min read
              </span>
              <span class="views">
                <i class="fas fa-eye"></i>
                {{ article.views }}
              </span>
            </div>
          </div>
          
          <div class="article-tags">
            <span 
              v-for="tag in article.tags" 
              :key="tag"
              class="tag"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
      </article>
    </div>

    <!-- No Articles -->
    <div v-if="filteredArticles.length === 0 && !loading" class="no-articles">
      <i class="fas fa-newspaper"></i>
      <h3>No articles found</h3>
      <p>Try adjusting your search or filter criteria</p>
    </div>

    <!-- Load More Button -->
    <div v-if="hasMoreArticles" class="load-more">
      <button @click="loadMore" class="load-more-btn">
        <i class="fas fa-plus"></i>
        Load More Articles
      </button>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useArticleStore } from '@/stores/articleStore'

export default {
  name: 'Articles',
  setup() {
    const router = useRouter()
    const articleStore = useArticleStore()
    
    const searchQuery = ref('')
    const selectedCategory = ref('')
    const loading = ref(false)
    const error = ref('')
    const hasMoreArticles = ref(true)
    
    const filteredArticles = computed(() => {
      let articles = articleStore.articles
      
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        articles = articles.filter(article => 
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.content.toLowerCase().includes(query)
        )
      }
      
      if (selectedCategory.value) {
        articles = articles.filter(article => 
          article.category === selectedCategory.value
        )
      }
      
      return articles
    })
    
    const fetchArticles = async () => {
      loading.value = true
      error.value = ''
      try {
        await articleStore.fetchArticles()
      } catch (err) {
        error.value = 'Failed to load articles'
        console.error('Error fetching articles:', err)
      } finally {
        loading.value = false
      }
    }
    
    const viewArticle = (articleId) => {
      router.push(`/articles/${articleId}`)
    }
    
    const loadMore = () => {
      // TODO: Implement pagination
      console.log('Load more articles')
    }
    
    const formatDate = (date) => {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(new Date(date))
    }
    
    onMounted(() => {
      fetchArticles()
    })
    
    return {
      searchQuery,
      selectedCategory,
      loading,
      error,
      hasMoreArticles,
      filteredArticles,
      fetchArticles,
      viewArticle,
      loadMore,
      formatDate
    }
  }
}
</script>

<style scoped>
.articles {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
}

.articles-header {
  text-align: center;
  margin-bottom: 3rem;
}

.articles-header h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 1rem 0;
}

.articles-header p {
  font-size: 1.2rem;
  color: #6c757d;
  margin: 0;
}

.articles-controls {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  min-width: 300px;
  position: relative;
  display: flex;
  align-items: center;
}

.search-box i {
  position: absolute;
  left: 1rem;
  color: #6c757d;
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s ease;
}

.search-input:focus {
  border-color: #ff6b35;
  box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
}

.filter-controls {
  min-width: 200px;
}

.filter-select {
  width: 100%;
  padding: 1rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  font-size: 1rem;
  background-color: white;
  outline: none;
  transition: border-color 0.3s ease;
}

.filter-select:focus {
  border-color: #ff6b35;
}

.loading, .error, .no-articles {
  text-align: center;
  padding: 4rem 2rem;
}

.loading i, .error i, .no-articles i {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.loading i {
  color: #ff6b35;
}

.error i {
  color: #dc3545;
}

.no-articles i {
  color: #6c757d;
}

.retry-button {
  background: #ff6b35;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem auto 0;
}

.retry-button:hover {
  background: #e55a2b;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.article-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.article-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.article-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.article-card:hover .article-image img {
  transform: scale(1.05);
}

.article-category {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #ff6b35;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.article-date {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.article-content {
  padding: 1.5rem;
}

.article-title {
  font-size: 1.3rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 1rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-excerpt {
  color: #6c757d;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.article-author {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6c757d;
}

.article-stats {
  display: flex;
  gap: 1rem;
  color: #6c757d;
}

.read-time, .views {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: #f8f9fa;
  color: #6c757d;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

.load-more {
  text-align: center;
  margin-top: 3rem;
}

.load-more-btn {
  background: #ff6b35;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 auto;
}

.load-more-btn:hover {
  background: #e55a2b;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
}

/* Responsive Design */
@media (max-width: 768px) {
  .articles-controls {
    flex-direction: column;
  }
  
  .search-box, .filter-controls {
    min-width: 100%;
  }
  
  .articles-grid {
    grid-template-columns: 1fr;
  }
  
  .article-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .article-stats {
    align-self: flex-end;
  }
}
</style>
