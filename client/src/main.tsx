import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRoutes.tsx";
import { Provider } from "react-redux";
import store from "./app/store.tsx";
import { setupInterceptors } from "./config/interceptors.tsx";

setupInterceptors(store);
createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <AppRoutes />
  </Provider>,
);
