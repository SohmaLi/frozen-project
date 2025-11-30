import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Products from "@/views/Products.vue";
import About from "@/views/About.vue";
import ProductDetail from "@/views/ProductDetail.vue";
import Articles from "@/views/Articles.vue";
import ArticleDetail from "@/views/ArticleDetail.vue";
import ElementDemo from "@/components/ElementDemo.vue";
import GameCenter from "@/views/GameCenter.vue";
import CombatScreen from "@/views/CombatScreen.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/products",
    name: "Products",
    component: Products,
  },
  {
    path: "/products/:id",
    name: "ProductDetail",
    component: ProductDetail,
    props: true,
  },
  {
    path: "/articles",
    name: "Articles",
    component: Articles,
  },
  {
    path: "/articles/:id",
    name: "ArticleDetail",
    component: ArticleDetail,
    props: true,
  },
  {
    path: "/about",
    name: "About",
    component: About,
  },
  {
    path: "/demo",
    name: "ElementDemo",
    component: ElementDemo,
  },
  {
    path: "/game-center",
    name: "GameCenter",
    component: GameCenter,
  },
  {
    path: "/game-center/combat",
    name: "CombatScreen",
    component: CombatScreen,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
