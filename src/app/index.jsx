import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EntitiesListPage from "../pages/EntitiesListPage";
import EntityDetailsPage from "../pages/EntityDetailsPage";

export default function Index() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/orders" />} />
                <Route path="/orders" element={<EntitiesListPage />} />
                <Route path="/orders/:id" element={<EntityDetailsPage />} />
            </Routes>
        </BrowserRouter>
    );
}
