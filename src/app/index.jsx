// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import EntitiesListPage from "../pages/EntitiesListPage";
// import EntityDetailsPage from "../pages/EntityDetailsPage";
//
// export default function Index() {
//     return (
//         <BrowserRouter>
//             <Routes>
//                 <Route path="/" element={<Navigate to="/orders" />} />
//
//                 <Route path="/orders" element={<EntitiesListPage />} />
//                 <Route path="/customers" element={<EntitiesListPage />} />
//
//                 <Route path="/:entityType/new" element={<EntityDetailsPage />} />
//                 <Route path="/:entityType/:id" element={<EntityDetailsPage />} />
//             </Routes>
//         </BrowserRouter>
//     );
// }
import { Provider } from 'react-redux';
import configureStore from 'misc/redux/configureStore';
import React from 'react';

import App from './containers/App';
import rootReducer from './reducers';

const store = configureStore(rootReducer);
export default function Index() {
    return (
        <Provider store={store} >
            <App />
        </Provider>
    );
}