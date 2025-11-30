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
      const message = error.response.data?.message || "Server error occurred";
      throw new Error(message);
    } else if (error.request) {
      throw new Error("Unable to connect to server");
    } else {
      throw new Error("Request error occurred");
    }
  }
);

export const articleService = {
  // Get all articles with optional filters
  async getArticles(filters = {}) {
    try {
      const params = new URLSearchParams();

      if (filters.category) params.append("category", filters.category);
      if (filters.search) params.append("search", filters.search);
      if (filters.author) params.append("author", filters.author);
      if (filters.tags) params.append("tags", filters.tags);
      if (filters.sortBy) params.append("sortBy", filters.sortBy);
      if (filters.sortOrder) params.append("sortOrder", filters.sortOrder);
      if (filters.page) params.append("page", filters.page);
      if (filters.limit) params.append("limit", filters.limit);

      const response = await apiClient.get(`/articles?${params.toString()}`);
      return response.data || response;
    } catch (error) {
      console.error("Error fetching articles:", error);
      throw error;
    }
  },

  // Get single article by ID
  async getArticleById(id) {
    try {
      const response = await apiClient.get(`/articles/${id}`);
      return response.data || response;
    } catch (error) {
      console.error("Error fetching article:", error);
      throw error;
    }
  },

  // Create new article
  async createArticle(articleData) {
    try {
      const response = await apiClient.post("/articles", articleData);
      return response.data || response;
    } catch (error) {
      console.error("Error creating article:", error);
      throw error;
    }
  },

  // Update existing article
  async updateArticle(id, articleData) {
    try {
      const response = await apiClient.put(`/articles/${id}`, articleData);
      return response.data || response;
    } catch (error) {
      console.error("Error updating article:", error);
      throw error;
    }
  },

  // Delete article
  async deleteArticle(id) {
    try {
      await apiClient.delete(`/articles/${id}`);
      return true;
    } catch (error) {
      console.error("Error deleting article:", error);
      throw error;
    }
  },

  // Get article categories
  async getCategories() {
    try {
      const response = await apiClient.get("/articles/categories");
      return response.data || response;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  // Search articles
  async searchArticles(query, filters = {}) {
    try {
      const searchFilters = { ...filters, search: query };
      return await this.getArticles(searchFilters);
    } catch (error) {
      console.error("Error searching articles:", error);
      throw error;
    }
  },
};

// Mock data for development/testing when API is not available
export const mockArticleData = [
  {
    id: 1,
    title: "The Complete Guide to Freezing Vegetables",
    excerpt:
      "Learn the best techniques for freezing vegetables to maintain their nutritional value and taste. Discover which vegetables freeze well and how to prepare them properly.",
    content: `
      <h2>Introduction</h2>
      <p>Freezing vegetables is one of the best ways to preserve their nutritional value and extend their shelf life. When done correctly, frozen vegetables can retain up to 90% of their original nutrients and maintain their taste and texture.</p>
      
      <h2>Best Vegetables for Freezing</h2>
      <p>Not all vegetables freeze equally well. Here are the best candidates:</p>
      <ul>
        <li><strong>Broccoli:</strong> Cut into florets and blanch for 3 minutes</li>
        <li><strong>Carrots:</strong> Slice or dice, blanch for 2-3 minutes</li>
        <li><strong>Green beans:</strong> Trim ends, blanch for 2 minutes</li>
        <li><strong>Corn:</strong> Remove from cob, blanch for 4 minutes</li>
        <li><strong>Peas:</strong> Shell and blanch for 1-2 minutes</li>
      </ul>
      
      <h2>Blanching Process</h2>
      <p>Blanching is crucial for freezing vegetables. It stops enzyme activity that can cause loss of flavor, color, and nutrients.</p>
      <ol>
        <li>Bring a large pot of water to a rolling boil</li>
        <li>Add vegetables in small batches</li>
        <li>Boil for the recommended time</li>
        <li>Immediately transfer to ice water to stop cooking</li>
        <li>Drain thoroughly before freezing</li>
      </ol>
      
      <h2>Storage Tips</h2>
      <p>Proper storage is essential for maintaining quality:</p>
      <ul>
        <li>Use airtight containers or freezer bags</li>
        <li>Remove as much air as possible</li>
        <li>Label with date and contents</li>
        <li>Store at 0°F (-18°C) or below</li>
        <li>Use within 8-12 months for best quality</li>
      </ul>
    `,
    image: "https://via.placeholder.com/800x400?text=Freezing+Vegetables",
    category: "tips",
    author: "Sarah Johnson",
    authorTitle: "Nutrition Expert",
    authorAvatar: "https://via.placeholder.com/50x50?text=SJ",
    publishedAt: "2024-01-15",
    readTime: 8,
    views: 1250,
    likes: 89,
    tags: ["freezing", "vegetables", "nutrition", "preservation"],
  },
  {
    id: 2,
    title: "10 Delicious Frozen Vegetable Recipes",
    excerpt:
      "Transform your frozen vegetables into mouth-watering dishes with these easy and nutritious recipes that the whole family will love.",
    content: `
      <h2>Quick and Easy Frozen Vegetable Recipes</h2>
      <p>Frozen vegetables are incredibly versatile and can be used in countless delicious recipes. Here are 10 of our favorites:</p>
      
      <h3>1. Stir-Fried Mixed Vegetables</h3>
      <p>Heat oil in a wok, add frozen mixed vegetables, and stir-fry for 5-7 minutes. Season with soy sauce, garlic, and ginger.</p>
      
      <h3>2. Creamy Vegetable Soup</h3>
      <p>Simmer frozen vegetables in vegetable broth until tender. Blend until smooth, add cream, and season to taste.</p>
      
      <h3>3. Roasted Frozen Vegetables</h3>
      <p>Toss frozen vegetables with olive oil, salt, and herbs. Roast at 425°F for 20-25 minutes until golden and tender.</p>
      
      <h3>4. Vegetable Curry</h3>
      <p>Sauté onions and garlic, add curry powder, then frozen vegetables. Simmer in coconut milk until heated through.</p>
      
      <h3>5. Vegetable Pasta</h3>
      <p>Add frozen vegetables to your favorite pasta during the last few minutes of cooking. Toss with sauce and serve.</p>
    `,
    image: "https://via.placeholder.com/800x400?text=Vegetable+Recipes",
    category: "recipes",
    author: "Mike Chen",
    authorTitle: "Chef",
    authorAvatar: "https://via.placeholder.com/50x50?text=MC",
    publishedAt: "2024-01-12",
    readTime: 12,
    views: 2100,
    likes: 156,
    tags: ["recipes", "cooking", "vegetables", "easy"],
  },
  {
    id: 3,
    title: "Nutritional Benefits of Frozen Foods",
    excerpt:
      "Discover why frozen foods can be just as nutritious as fresh ones, and sometimes even more so. Learn about the science behind frozen food nutrition.",
    content: `
      <h2>The Science of Frozen Food Nutrition</h2>
      <p>Contrary to popular belief, frozen foods can be just as nutritious as fresh foods, and in some cases, even more nutritious.</p>
      
      <h2>Why Frozen Foods Retain Nutrients</h2>
      <p>Frozen foods are typically processed at peak ripeness when their nutritional content is highest. The freezing process locks in these nutrients, preventing degradation that occurs in fresh foods over time.</p>
      
      <h2>Key Nutritional Advantages</h2>
      <ul>
        <li><strong>Vitamin C:</strong> Frozen vegetables often contain more vitamin C than fresh ones that have been stored for days</li>
        <li><strong>Antioxidants:</strong> Freezing preserves antioxidants that would otherwise degrade</li>
        <li><strong>Fiber:</strong> Fiber content remains unchanged during freezing</li>
        <li><strong>Minerals:</strong> Essential minerals like iron and calcium are preserved</li>
      </ul>
      
      <h2>Best Practices for Maximum Nutrition</h2>
      <p>To get the most nutritional value from frozen foods:</p>
      <ol>
        <li>Choose products with no added salt or sugar</li>
        <li>Cook frozen vegetables quickly to minimize nutrient loss</li>
        <li>Use minimal water when cooking</li>
        <li>Store properly to maintain quality</li>
      </ol>
    `,
    image: "https://via.placeholder.com/800x400?text=Nutrition+Benefits",
    category: "health",
    author: "Dr. Emily Rodriguez",
    authorTitle: "Nutritionist",
    authorAvatar: "https://via.placeholder.com/50x50?text=ER",
    publishedAt: "2024-01-10",
    readTime: 6,
    views: 1800,
    likes: 134,
    tags: ["nutrition", "health", "frozen foods", "vitamins"],
  },
  {
    id: 4,
    title: "Proper Storage Techniques for Frozen Foods",
    excerpt:
      "Master the art of storing frozen foods to maintain quality, prevent freezer burn, and maximize shelf life. Essential tips for every home cook.",
    content: `
      <h2>Mastering Frozen Food Storage</h2>
      <p>Proper storage is crucial for maintaining the quality and safety of frozen foods. Follow these guidelines to get the best results.</p>
      
      <h2>Temperature Control</h2>
      <p>Your freezer should maintain a temperature of 0°F (-18°C) or below. Use a freezer thermometer to monitor temperature regularly.</p>
      
      <h2>Packaging Guidelines</h2>
      <ul>
        <li><strong>Freezer bags:</strong> Remove air and seal tightly</li>
        <li><strong>Containers:</strong> Use airtight, freezer-safe containers</li>
        <li><strong>Vacuum sealing:</strong> Best for long-term storage</li>
        <li><strong>Wrapping:</strong> Use heavy-duty aluminum foil or freezer paper</li>
      </ul>
      
      <h2>Preventing Freezer Burn</h2>
      <p>Freezer burn occurs when air reaches the food surface. Prevent it by:</p>
      <ol>
        <li>Removing as much air as possible from packaging</li>
        <li>Using proper wrapping materials</li>
        <li>Rotating stock regularly</li>
        <li>Maintaining consistent freezer temperature</li>
      </ol>
      
      <h2>Storage Times</h2>
      <p>Different foods have different optimal storage times:</p>
      <ul>
        <li>Vegetables: 8-12 months</li>
        <li>Fruits: 8-12 months</li>
        <li>Meat: 3-12 months (depending on type)</li>
        <li>Bread: 2-3 months</li>
        <li>Prepared meals: 2-3 months</li>
      </ul>
    `,
    image: "https://via.placeholder.com/800x400?text=Storage+Techniques",
    category: "storage",
    author: "James Wilson",
    authorTitle: "Food Safety Expert",
    authorAvatar: "https://via.placeholder.com/50x50?text=JW",
    publishedAt: "2024-01-08",
    readTime: 7,
    views: 1650,
    likes: 98,
    tags: ["storage", "freezer", "food safety", "preservation"],
  },
  {
    id: 5,
    title: "Quick Frozen Vegetable Side Dishes",
    excerpt:
      "Transform frozen vegetables into impressive side dishes in minutes. Perfect for busy weeknights when you need something quick and healthy.",
    content: `
      <h2>Quick and Easy Side Dishes</h2>
      <p>Frozen vegetables are perfect for creating quick, healthy side dishes that complement any main course.</p>
      
      <h3>Garlic Butter Green Beans</h3>
      <p>Sauté frozen green beans in butter with minced garlic. Season with salt, pepper, and a squeeze of lemon juice.</p>
      
      <h3>Honey Glazed Carrots</h3>
      <p>Cook frozen carrots until tender, then glaze with honey, butter, and a pinch of cinnamon.</p>
      
      <h3>Cheesy Broccoli</h3>
      <p>Steam frozen broccoli until tender, then top with melted cheese and breadcrumbs. Broil until golden.</p>
      
      <h3>Mediterranean Mixed Vegetables</h3>
      <p>Toss frozen mixed vegetables with olive oil, oregano, and feta cheese. Roast until tender and golden.</p>
    `,
    image: "https://via.placeholder.com/800x400?text=Side+Dishes",
    category: "recipes",
    author: "Lisa Thompson",
    authorTitle: "Home Cook",
    authorAvatar: "https://via.placeholder.com/50x50?text=LT",
    publishedAt: "2024-01-05",
    readTime: 5,
    views: 1420,
    likes: 76,
    tags: ["side dishes", "quick", "vegetables", "easy"],
  },
  {
    id: 6,
    title: "Freezing Fruits: A Complete Guide",
    excerpt:
      "Learn how to freeze fruits properly to preserve their flavor, texture, and nutritional value. Tips for different types of fruits and best practices.",
    content: `
      <h2>Freezing Fruits Successfully</h2>
      <p>Freezing fruits requires different techniques than vegetables. Here's everything you need to know.</p>
      
      <h2>Preparation Methods</h2>
      <p>Different fruits require different preparation:</p>
      <ul>
        <li><strong>Berries:</strong> Wash, dry, and freeze on trays before bagging</li>
        <li><strong>Stone fruits:</strong> Pit, slice, and treat with ascorbic acid</li>
        <li><strong>Citrus:</strong> Peel, section, and remove membranes</li>
        <li><strong>Bananas:</strong> Peel and slice before freezing</li>
      </ul>
      
      <h2>Preventing Browning</h2>
      <p>Many fruits brown when frozen. Prevent this by:</p>
      <ol>
        <li>Using ascorbic acid (vitamin C) solution</li>
        <li>Blanching briefly for some fruits</li>
        <li>Adding sugar or syrup</li>
        <li>Using lemon juice</li>
      </ol>
      
      <h2>Storage Tips</h2>
      <p>Store frozen fruits properly to maintain quality:</p>
      <ul>
        <li>Use airtight containers</li>
        <li>Label with date and contents</li>
        <li>Store at 0°F or below</li>
        <li>Use within 8-12 months</li>
      </ul>
    `,
    image: "https://via.placeholder.com/800x400?text=Freezing+Fruits",
    category: "tips",
    author: "Maria Garcia",
    authorTitle: "Food Preservation Specialist",
    authorAvatar: "https://via.placeholder.com/50x50?text=MG",
    publishedAt: "2024-01-03",
    readTime: 9,
    views: 1980,
    likes: 145,
    tags: ["fruits", "freezing", "preservation", "tips"],
  },
];

// Use mock data for development (no API calls)
const useMockData = true;

if (useMockData) {
  // Override all service methods to use mock data
  articleService.getArticles = async (filters = {}) => {
    console.log("Using mock data for articles");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredData = [...mockArticleData];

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
          item.title.toLowerCase().includes(searchTerm) ||
          item.excerpt.toLowerCase().includes(searchTerm) ||
          item.content.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.author) {
      filteredData = filteredData.filter((item) =>
        item.author.toLowerCase().includes(filters.author.toLowerCase())
      );
    }

    if (filters.tags) {
      const tagArray = filters.tags.split(",");
      filteredData = filteredData.filter((item) =>
        tagArray.some((tag) => item.tags.includes(tag.trim()))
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

  articleService.getArticleById = async (id) => {
    console.log("Using mock data for article detail");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const article = mockArticleData.find((a) => a.id === parseInt(id));
    if (!article) {
      throw new Error("Article not found");
    }
    return article;
  };

  articleService.createArticle = async (articleData) => {
    console.log("Using mock data for create article");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newArticle = {
      id: Math.max(...mockArticleData.map((a) => a.id)) + 1,
      ...articleData,
      publishedAt: new Date().toISOString().split("T")[0],
      views: 0,
      likes: 0,
    };

    mockArticleData.push(newArticle);
    return newArticle;
  };

  articleService.updateArticle = async (id, articleData) => {
    console.log("Using mock data for update article");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const index = mockArticleData.findIndex((a) => a.id === parseInt(id));
    if (index === -1) {
      throw new Error("Article not found");
    }

    mockArticleData[index] = {
      ...mockArticleData[index],
      ...articleData,
      updatedAt: new Date().toISOString(),
    };

    return mockArticleData[index];
  };

  articleService.deleteArticle = async (id) => {
    console.log("Using mock data for delete article");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const index = mockArticleData.findIndex((a) => a.id === parseInt(id));
    if (index === -1) {
      throw new Error("Article not found");
    }

    mockArticleData.splice(index, 1);
    return true;
  };

  articleService.getCategories = async () => {
    console.log("Using mock data for categories");

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const categories = [
      { id: "tips", name: "Tips & Tricks", count: 2 },
      { id: "recipes", name: "Recipes", count: 2 },
      { id: "health", name: "Health & Nutrition", count: 1 },
      { id: "storage", name: "Storage Guide", count: 1 },
    ];

    return categories;
  };

  articleService.searchArticles = async (query, filters = {}) => {
    console.log("Using mock data for search articles");
    return await articleService.getArticles({ ...filters, search: query });
  };
}
