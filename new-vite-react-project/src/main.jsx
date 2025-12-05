import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// function MyApp() {
//   return (
//     <div>
//       <h1>Custom App | chai</h1>
//     </div>
//   );
// }

// ReactDOM.createRoot(document.getElementById("root")).render(<MyApp />);










const reactElem = React.createElement(
    
    'a',
    { href: "https://google.com", target: '_blank' },
    'click me to visit google'



)
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
