import React from "react";
import ReactDOM from "react-dom/client";
import List from "./component/classz/List.jsx"
import "bootstrap/dist/css/bootstrap.min.css";

const students = [
    { id: 1, name: "Hy", score: 7 },
    { id: 2, name: "Vy", score: 4 },
    { id: 3, name: "Ly", score: 10 },
    { id: 4, name: "My", score: 6 }
];

function App() {
    return (
        <div>
            <List students={students} />
        </div>
    );
}

export default App;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);