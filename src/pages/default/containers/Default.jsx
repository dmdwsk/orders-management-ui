
import { Routes, Route } from 'react-router-dom';
import EntitiesListContainer from 'pages/default/containers/EntitiesListContainer';
import EntityDetailsContainer from 'pages/default/containers/EntityDetailsContainer';

export default function Default() {
    return (
        <Routes>
            <Route path="orders" element={<EntitiesListContainer />} />
            <Route path="customers" element={<EntitiesListContainer />} />

            <Route path="orders/:id" element={<EntityDetailsContainer />} />
            <Route path="customers/:id" element={<EntityDetailsContainer />} />
        </Routes>
    );
}
