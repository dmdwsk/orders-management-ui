import { BrowserRouter, Routes, Route } from "react-router-dom";
import EntitiesListPage from "../pages/EntitiesListPage";
import EntityDetailsPage from "../pages/EntityDetailsPage";


export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/orders" element={<EntitiesListPage />} />
                <Route path="/orders/:id" element={<EntityDetailsPage />} />
            </Routes>
        </BrowserRouter>
    );
}
