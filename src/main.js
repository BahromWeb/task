import { createApp } from "vue";
import { Quasar, Notify, Dialog, Loading } from "quasar";
import router from "./router";
import App from "./App.vue";

import "@quasar/extras/material-icons/material-icons.css";
import "@quasar/extras/material-icons-outlined/material-icons-outlined.css";
import "@quasar/extras/material-icons-round/material-icons-round.css";
import "quasar/dist/quasar.css";

import "./styles/global.css";

const app = createApp(App);

app.use(Quasar, {
  plugins: {
    Notify,
    Dialog,
    Loading,
  },
  config: {
    notify: {
      position: "top-right",
      timeout: 2500,
      textColor: "white",
      actions: [{ icon: "close", color: "white" }],
    },
  },
});

app.use(router);

app.mount("#app");
