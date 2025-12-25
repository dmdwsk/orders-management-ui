
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import EntitiesListView from 'pages/components/EntitiesListView';
import useChangePage from 'misc/hooks/useChangePage';
import * as pages from '../../../constants/pages';
import pagesURLs from '../../../constants/pagesURLs';

import {
    initFiltersFromStorage,
    setOrderFilters,
    setCustomerFilters,
    applyFilters,
    confirmDeleteEntity,
    closeConfirmDelete,
    performDeleteEntity,
} from 'app/actions/entities';

export default function EntitiesListContainer() {
    const dispatch = useDispatch();
    const changePage = useChangePage();
    const location = useLocation();

    const orders = useSelector((s) => s.entities.orders.items);
    const customers = useSelector((s) => s.entities.customers.items);
    const ordersTotal = useSelector((s) => s.entities.orders.total);
    const customersTotal = useSelector((s) => s.entities.customers.total);

    const orderFilters = useSelector((s) => s.entities.orderFilters);
    const customerFilters = useSelector((s) => s.entities.customerFilters);

    const message = useSelector((s) => s.entities.ui.message);
    const entityToDelete = useSelector((s) => s.entities.ui.confirmDelete);

    const ordersError = useSelector((s) => s.entities.orders.error);
    const customersError = useSelector((s) => s.entities.customers.error);
    const error = ordersError || customersError;

    const buildEntityDetailsUrl = (entityType, id) =>
        pagesURLs[pages.entityDetails]
            .replace(':entityType', entityType)
            .replace(':id', String(id));

    const onAddEntity = (type) => {
        changePage({
            pathname: `/entity/${type}/new`,
            state: { from: { pathname: location.pathname, search: location.search } },
        });
    };

    const onOrderClick = (id) => {
        changePage({
            pathname: buildEntityDetailsUrl('order', id),
            state: { from: { pathname: location.pathname, search: location.search } },
        });
    };

    const onCustomerClick = (id) => {
        changePage({
            pathname: buildEntityDetailsUrl('customer', id),
            state: { from: { pathname: location.pathname, search: location.search } },
        });
    };


    useEffect(() => {
        dispatch(initFiltersFromStorage());
        dispatch(applyFilters());
    }, [dispatch]);

    return (
        <EntitiesListView
            orders={orders}
            customers={customers}
            onOrderClick={onOrderClick}
            onCustomerClick={onCustomerClick}
            onAddEntity={onAddEntity}
            onDelete={(payload) => dispatch(confirmDeleteEntity(payload))}
            entityToDelete={entityToDelete}
            onConfirmDelete={() => dispatch(performDeleteEntity())}
            onCancelDelete={() => dispatch(closeConfirmDelete())}
            message={message}
            error={error}
            orderFilters={orderFilters}
            customerFilters={customerFilters}
            onOrderFiltersChange={(next) => dispatch(setOrderFilters(next))}
            onCustomerFiltersChange={(next) => dispatch(setCustomerFilters(next))}
            onApplyFilters={() => dispatch(applyFilters())}
            ordersTotal={ordersTotal}
            customersTotal={customersTotal}
        />
    );
}
