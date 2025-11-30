<template>
  <div class="article-detail">
    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <i class="fas fa-spinner fa-spin"></i>
      <p>Loading article...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error">
      <i class="fas fa-exclamation-triangle"></i>
      <p>{{ error }}</p>
      <button @click="fetchArticle" class="retry-button">
        <i class="fas fa-redo"></i> Try Again
      </button>
      <router-link to="/articles" class="back-link">
        <i class="fas fa-arrow-left"></i> Back to Articles
      </router-link>
    </div>

    <!-- Article Content -->
    <article v-else-if="article" class="article-content">
      <!-- Back Button -->
      <button @click="goBack" class="back-button">
        <i class="fas fa-arrow-left"></i> Back
      </button>

      <!-- Article Header -->
      <header class="article-header">
        <div class="article-meta">
          <div class="article-category">{{ article.category }}</div>
          <div class="article-date">
            <i class="fas fa-calendar"></i>
            {{ formatDate(article.publishedAt) }}
          </div>
        </div>
        
        <h1 class="article-title">{{ article.title }}</h1>
        
        <div class="article-info">
          <div class="author-info">
            <img :src="article.authorAvatar" :alt="article.author" class="author-avatar">
            <div class="author-details">
              <span class="author-name">{{ article.author }}</span>
              <span class="author-title">{{ article.authorTitle }}</span>
            </div>
          </div>
          
          <div class="article-stats">
            <div class="stat">
              <i class="fas fa-clock"></i>
              <span>{{ article.readTime }} min read</span>
            </div>
            <div class="stat">
              <i class="fas fa-eye"></i>
              <span>{{ article.views }} views</span>
            </div>
            <div class="stat">
              <i class="fas fa-heart"></i>
              <span>{{ article.likes }} likes</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Featured Image -->
      <div class="featured-image">
        <img :src="article.image" :alt="article.title">
      </div>

      <!-- Article Body -->
      <div class="article-body">
        <div class="article-excerpt">
          <p>{{ article.excerpt }}</p>
        </div>

        <div class="article-text" v-html="article.content"></div>

        <!-- Article Tags -->
        <div class="article-tags">
          <h4>Tags:</h4>
          <div class="tags-list">
            <span 
              v-for="tag in article.tags" 
              :key="tag"
              class="tag"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
      </div>

      <!-- Article Actions -->
      <div class="article-actions">
        <button class="action-btn like" @click="toggleLike">
          <i :class="isLiked ? 'fas fa-heart' : 'far fa-heart'"></i>
          {{ isLiked ? 'Liked' : 'Like' }} ({{ article.likes }})
        </button>
        <button class="action-btn share" @click="shareArticle">
          <i class="fas fa-share"></i>
          Share
        </button>
        <button class="action-btn bookmark" @click="toggleBookmark">
          <i :class="isBookmarked ? 'fas fa-bookmark' : 'far fa-bookmark'"></i>
          {{ isBookmarked ? 'Bookmarked' : 'Bookmark' }}
        </button>
      </div>

      <!-- Related Articles -->
      <section class="related-articles">
        <h3>Related Articles</h3>
        <div class="related-grid">
          <div 
            v-for="relatedArticle in relatedArticles" 
            :key="relatedArticle.id"
            class="related-card"
            @click="viewArticle(relatedArticle.id)"
          >
            <img :src="relatedArticle.image" :alt="relatedArticle.title">
            <div class="related-content">
              <h4>{{ relatedArticle.title }}</h4>
              <p>{{ relatedArticle.excerpt }}</p>
              <div class="related-meta">
                <span class="related-date">{{ formatDate(relatedArticle.publishedAt) }}</span>
                <span class="related-read-time">{{ relatedArticle.readTime }} min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticleStore } from '@/stores/articleStore'

export default {
  name: 'ArticleDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const articleStore = useArticleStore()
    
    const loading = ref(false)
    const error = ref('')
    const isLiked = ref(false)
    const isBookmarked = ref(false)
    
    const article = computed(() => {
      return articleStore.articles.find(a => a.id === parseInt(route.params.id))
    })
    
    const relatedArticles = computed(() => {
      if (!article.value) return []
      return articleStore.articles
        .filter(a => a.id !== article.value.id && a.category === article.value.category)
        .slice(0, 3)
    })
    
    const fetchArticle = async () => {
      loading.value = true
      error.value = ''
      try {
        await articleStore.fetchArticleById(route.params.id)
      } catch (err) {
        error.value = 'Failed to load article'
        console.error('Error fetching article:', err)
      } finally {
        loading.value = false
      }
    }
    
    const goBack = () => {
      router.go(-1)
    }
    
    const viewArticle = (articleId) => {
      router.push(`/articles/${articleId}`)
    }
    
    const toggleLike = () => {
      isLiked.value = !isLiked.value
      // TODO: Implement like functionality
    }
    
    const toggleBookmark = () => {
      isBookmarked.value = !isBookmarked.value
      // TODO: Implement bookmark functionality
    }
    
    const shareArticle = () => {
      if (navigator.share) {
        navigator.share({
          title: article.value.title,
          text: article.value.excerpt,
          url: window.location.href
        })
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href)
        alert('Link copied to clipboard!')
      }
    }
    
    const formatDate = (date) => {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(new Date(date))
    }
    
    onMounted(() => {
      if (!article.value) {
        fetchArticle()
      }
    })
    
    return {
      loading,
      error,
      article,
      relatedArticles,
      isLiked,
      isBookmarked,
      fetchArticle,
      goBack,
      viewArticle,
      toggleLike,
      toggleBookmark,
      shareArticle,
      formatDate
    }
  }
}
</script>

<style scoped>
.article-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 0;
}

.loading, .error {
  text-align: center;
  padding: 4rem 2rem;
}

.loading i, .error i {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.loading i {
  color: #ff6b35;
}

.error i {
  color: #dc3545;
}

.retry-button, .back-link {
  background: #ff6b35;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin: 0.5rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.retry-button:hover, .back-link:hover {
  background: #e55a2b;
}

.article-content {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.back-button {
  background: #f8f9fa;
  color: #6c757d;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin: 2rem 0 1rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: #e9ecef;
  color: #2c3e50;
}

.article-header {
  padding: 2rem;
  border-bottom: 1px solid #e9ecef;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.article-category {
  background: #ff6b35;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.article-date {
  color: #6c757d;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.article-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 2rem 0;
  line-height: 1.2;
}

.article-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.author-details {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: 600;
  color: #2c3e50;
}

.author-title {
  font-size: 0.9rem;
  color: #6c757d;
}

.article-stats {
  display: flex;
  gap: 1.5rem;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6c757d;
  font-size: 0.9rem;
}

.featured-image {
  width: 100%;
  height: 400px;
  overflow: hidden;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-body {
  padding: 2rem;
}

.article-excerpt {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border-left: 4px solid #ff6b35;
}

.article-excerpt p {
  font-size: 1.1rem;
  color: #2c3e50;
  margin: 0;
  font-style: italic;
  line-height: 1.6;
}

.article-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #2c3e50;
  margin-bottom: 2rem;
}

.article-text h2 {
  font-size: 1.8rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 2rem 0 1rem 0;
}

.article-text h3 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 1.5rem 0 0.75rem 0;
}

.article-text p {
  margin-bottom: 1.5rem;
}

.article-text ul, .article-text ol {
  margin-bottom: 1.5rem;
  padding-left: 2rem;
}

.article-text li {
  margin-bottom: 0.5rem;
}

.article-tags {
  margin-bottom: 2rem;
}

.article-tags h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 1rem 0;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: #f8f9fa;
  color: #6c757d;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tag:hover {
  background: #ff6b35;
  color: white;
}

.article-actions {
  display: flex;
  gap: 1rem;
  padding: 2rem;
  border-top: 1px solid #e9ecef;
  flex-wrap: wrap;
}

.action-btn {
  padding: 0.75rem 1.5rem;
  border: 2px solid #e9ecef;
  background: white;
  color: #6c757d;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.action-btn:hover {
  border-color: #ff6b35;
  color: #ff6b35;
}

.action-btn.like:hover {
  background: #ff6b35;
  color: white;
}

.action-btn.share:hover {
  background: #28a745;
  border-color: #28a745;
  color: white;
}

.action-btn.bookmark:hover {
  background: #ffc107;
  border-color: #ffc107;
  color: white;
}

.related-articles {
  padding: 2rem;
  border-top: 1px solid #e9ecef;
  background: #f8f9fa;
}

.related-articles h3 {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 2rem 0;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.related-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
}

.related-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.related-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.related-content {
  padding: 1.5rem;
}

.related-content h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 0.75rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-content p {
  color: #6c757d;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0 0 1rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: #6c757d;
}

/* Responsive Design */
@media (max-width: 768px) {
  .article-title {
    font-size: 2rem;
  }
  
  .article-info {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .article-stats {
    align-self: flex-end;
  }
  
  .article-actions {
    flex-direction: column;
  }
  
  .action-btn {
    justify-content: center;
  }
  
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
