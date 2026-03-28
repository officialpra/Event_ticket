import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { EventProvider } from "./context/eventContext";
import { Provider } from "react-redux";
import { store } from "./store/reduxStore";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
  //   <EventProvider>
  //     <App />
  //   </EventProvider>
  //   ,
  // </React.StrictMode>,
  <Provider store={store}>
    <App />,
  </Provider>,
);

reportWebVitals();
