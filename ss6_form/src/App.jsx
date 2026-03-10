import {Routes, Route} from "react-router-dom";
import PlayerPage from "./page/PlayerPage.jsx";
import HomePage from "./page/HomePage.jsx";

function App() {

    return (
        <Routes>
            <Route path="/player/*" element={<PlayerPage/>}/>
            <Route path="/" element={<HomePage/>}/>
        </Routes>
    )
}

export default App;