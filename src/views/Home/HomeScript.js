// HomeScript.js - Logic cho Home component
import { ref } from 'vue'

export function useHomeLogic() {
  // Element Plus reactive data
  const rating = ref(5)
  const selectedSize = ref('S')
  const quantity = ref(1)
  const isFavorited = ref(false)

  const toggleFavorite = () => {
    isFavorited.value = !isFavorited.value
  }

  const featuredProducts = ref([
    {
      id: 1,
      name: 'Frozen Carrots',
      price: 14.99,
      rating: '4.5K',
      image: 'https://via.placeholder.com/200x150?text=Carrots'
    },
    {
      id: 2,
      name: 'Frozen Broccoli',
      price: 12.99,
      rating: '3.2K',
      image: 'https://via.placeholder.com/200x150?text=Broccoli'
    },
    {
      id: 3,
      name: 'Frozen Peas',
      price: 9.99,
      rating: '2.8K',
      image: 'https://via.placeholder.com/200x150?text=Peas'
    },
    {
      id: 4,
      name: 'Frozen Corn',
      price: 11.99,
      rating: '4.1K',
      image: 'https://via.placeholder.com/200x150?text=Corn'
    }
  ])

  const dailyDeals = ref([
    {
      id: 1,
      name: 'Frozen Vegetable Mix',
      oldPrice: 19.99,
      newPrice: 9.99,
      stock: '12 In stock',
      inStock: true,
      image: 'https://via.placeholder.com/80x80?text=Deal1'
    },
    {
      id: 2,
      name: 'Frozen Fruit Pack',
      oldPrice: 24.99,
      newPrice: 12.99,
      stock: 'Out of Stock',
      inStock: false,
      image: 'https://via.placeholder.com/80x80?text=Deal2'
    }
  ])

  const categories = ref([
    {
      id: 1,
      name: 'Frozen Vegetables',
      count: 1450,
      icon: '🥬'
    },
    {
      id: 2,
      name: 'Frozen Fruits',
      count: 890,
      icon: '🍓'
    },
    {
      id: 3,
      name: 'Frozen Meat',
      count: 650,
      icon: '🥩'
    },
    {
      id: 4,
      name: 'Frozen Seafood',
      count: 420,
      icon: '🦐'
    }
  ])

  return {
    rating,
    selectedSize,
    quantity,
    isFavorited,
    toggleFavorite,
    featuredProducts,
    dailyDeals,
    categories
  }
}
