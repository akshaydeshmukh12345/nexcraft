// Mount the routed React app and load the three grouped stylesheets in cascade order.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store";
import router from "./app/router";
import "./styles/global.css";
import "./styles/home.css";
import "./styles/service-pages.css";
import "./styles/business-pages.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
