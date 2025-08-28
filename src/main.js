import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import "./styles/global.css";
import "./styles/utility.css";
import { router } from "./router/router";

const app = createApp(App);
app.use(router);
app.use(createPinia());
app.mount("#app");
