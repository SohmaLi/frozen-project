import { createApp } from "vue";
import { createPinia } from "pinia";
import router from "./router";
import App from "./App.vue";
import "./assets/styles/main.scss";
import "@fortawesome/fontawesome-free/css/all.min.css";

// Element Plus
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "./assets/styles/element-theme.scss";

// Conditional SCSS loading based on route
import { watch } from "vue";

// Function to load page-specific styles
function loadPageStyles(routeName) {
  // Remove existing page styles
  const existingStyle = document.getElementById("page-specific-styles");
  if (existingStyle) {
    existingStyle.remove();
  }

  // Load styles based on route
  switch (routeName) {
    case "Home":
      import("./assets/styles/home.scss");
      break;
    case "Products":
      // import('./assets/styles/products.scss');
      break;
    case "Articles":
      // import('./assets/styles/articles.scss');
      break;
    default:
      // No specific styles for other pages
      break;
  }
}

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(ElementPlus);

// Watch for route changes and load appropriate styles
router.afterEach((to) => {
  loadPageStyles(to.name);
});

// Load initial styles
loadPageStyles(router.currentRoute.value.name);

app.mount("#app");
