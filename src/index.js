import React from "react";
import { createRoot } from "react-dom/client";

class App extends React.Component {
  render() {
    window.navigator.geolocation.getCurrentPosition(
      (position) => console.log(position),
      (error) => console.log(error)
    );

    return <div>You are in the Northern Hemisphere</div>;
  }
}

const root = createRoot(document.querySelector("#root"));
root.render(<App />);
