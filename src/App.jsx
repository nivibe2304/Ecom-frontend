import { Routes, Route, BrowserRouter, Link } from "react-router-dom"
import Home from "./Home";
import Shops from "./Shops"
// import ShopsDetails from "./ShopsDetails";
// import Aboutus from "./Aboutus"

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Home />}
            />
            <Route
                path="/home"
                element={<Home />}
            />
            <Route
                path="/shops"
                element={<Shops />}
            />
        </Routes>
    );
}
export default App;