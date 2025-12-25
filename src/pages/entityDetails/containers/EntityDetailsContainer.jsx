import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import useChangePage from 'misc/hooks/useChangePage';
import { fetchEntity, generateNextId, saveEntity } from 'misc/requests/entityDetailsApi';
import { useLocation } from 'react-router-dom';

function emptyOrder() {
    return { id: null, date: '', totalPrice: '', products: '', customerId: '' };
}

function emptyCustomer() {
    return { id: null, customerName: '' };
}

export default function EntityDetailsContainer() {
    const { entityType, id } = useParams();
    const changePage = useChangePage();
    const location = useLocation();
    const from = location.state?.from;

    const isCreateMode = id === 'new';

    const [mode, setMode] = useState(isCreateMode ? 'edit' : 'view');
    const [loading, setLoading] = useState(!isCreateMode);
    const [saving, setSaving] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});


    const entityLabelMap = { order: 'Order', customer: 'Customer' };
    const entityLabel = entityLabelMap[entityType] || entityType;

    const title = isCreateMode
        ? `Create ${entityLabel}`
        : mode === 'edit'
            ? `Edit ${entityLabel}`
            : `${entityLabel} details`;

    const [entity, setEntity] = useState(null);
    const [draft, setDraft] = useState(null);

    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);




    const initial = useMemo(() => {
        if (entityType === 'order') return emptyOrder();
        if (entityType === 'customer') return emptyCustomer();
        return null;
    }, [entityType]);

    useEffect(() => {
        let mounted = true;

        if (!initial) return;
        setMode(isCreateMode ? 'edit' : 'view');
        setFieldErrors({});
        setError(null);


        if (isCreateMode) {
            const seeded = { ...initial, id: generateNextId(entityType) };
            setEntity(seeded);
            setDraft(seeded);
            setLoading(false);
            return;
        }

        setLoading(true);
        fetchEntity(entityType, id).then((data) => {
            if (!mounted) return;
            setEntity(data);
            setDraft(data);
            setLoading(false);
        });

        return () => {
            mounted = false;
        };
    }, [entityType, id, isCreateMode, initial]);


    const goBack = () =>
        from
            ? changePage({ pathname: from.pathname, search: from.search })
            : changePage({ pathname: '/default' });

    const startEdit = () => {
        setError(null);
        setFieldErrors({});
        setDraft(entity);
        setMode('edit');
    };

    const cancelEdit = () => {
        setError(null);
        setFieldErrors({});

        if (isCreateMode) {
            goBack();
            return;
        }

        setDraft(entity);
        setMode('view');
    };



    const validate = (type, data) => {
        const errs = {};

        const req = (v) => String(v ?? '').trim().length > 0;

        if (type === 'order') {
            if (!req(data.date)) errs.date = 'Date is required';

            const total = Number(data.totalPrice);
            if (!req(data.totalPrice) || Number.isNaN(total)) errs.totalPrice = 'Total price must be a number';
            else if (total <= 0) errs.totalPrice = 'Total price must be > 0';

            if (!req(data.products)) errs.products = 'Products is required';
            else if (String(data.products).trim().length < 2) errs.products = 'Products is too short';

            const cid = Number(data.customerId);
            if (!req(data.customerId) || Number.isNaN(cid)) errs.customerId = 'Customer ID must be a number';
            else if (cid <= 0) errs.customerId = 'Customer ID must be > 0';
        }

        if (type === 'customer') {
            if (!req(data.customerName)) errs.customerName = 'Customer name is required';
            else if (String(data.customerName).trim().length < 2) errs.customerName = 'Customer name is too short';
            else if (String(data.customerName).trim().length > 50) errs.customerName = 'Max length is 50';
        }

        return errs;
    };

    const inputStyle = (name) => ({
        border: fieldErrors[name] ? '1px solid crimson' : undefined,
        outline: fieldErrors[name] ? '2px solid rgba(220,20,60,0.15)' : undefined,
    });


    const onSave = async () => {
        if (!draft) return;
        setError(null);

        const errs = validate(entityType, draft);
        setFieldErrors(errs);

        if (Object.keys(errs).length > 0) {
            setError('Please fix highlighted fields');
            return;
        }

        setSaving(true);
        try {
            const saved = await saveEntity(entityType, draft, { forceCreate: isCreateMode });

            setEntity(saved);
            setDraft(saved);

            if (isCreateMode) {
                changePage({
                    pathname: `/entity/${entityType}/${saved.id}`,
                    replace: true,
                    state: { from },
                });
                return;
            }

            setMode('view');
            setMessage('Saved successfully');
            setTimeout(() => setMessage(null), 2500);
        } catch (e) {
            setError('Failed to save');
        } finally {
            setSaving(false);
        }

    };


    if (!initial) {
        return (
            <div>
                <button onClick={goBack}>Back</button>
                <h1>Not found</h1>
            </div>
        );
    }

    if (loading) {
        return (
            <div>
                <button onClick={goBack}>Back</button>
                <h1>Loading...</h1>
            </div>
        );
    }
    if (!entity) {
        return (
            <div>
                <button onClick={goBack}>Back</button>
                <h1>Not found</h1>
                <p>Type: {entityType}</p>
                <p>ID: {id}</p>
            </div>
        );
    }


    return (
        <div style={{ maxWidth: 820 }}>
            <button onClick={goBack}>Back</button>

            {message && <div className="success-message">{message}</div>}
            {error && <div style={{ margin: '10px 0', color: 'crimson' }}>{error}</div>}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>{title}</h1>

                {mode === 'view' && (
                    <button onClick={startEdit} title="Edit" aria-label="Edit">
                        Edit
                    </button>
                )}
            </div>

            {mode === 'view' && (
                <div style={{ lineHeight: 1.8 }}>
                    {entityType === 'order' && (
                        <>
                            <div><b>ID:</b> {entity.id}</div>
                            <div><b>Date:</b> {entity.date}</div>
                            <div><b>Total price:</b> {entity.totalPrice}</div>
                            <div><b>Products:</b> {entity.products}</div>
                            <div><b>Customer ID:</b> {entity.customerId}</div>
                        </>
                    )}

                    {entityType === 'customer' && (
                        <>
                            <div><b>ID:</b> {entity.id}</div>
                            <div><b>Name:</b> {entity.customerName}</div>
                        </>
                    )}
                </div>
            )}

            {mode === 'edit' && (
                <div style={{ display: 'grid', gap: 10 }}>
                    {entityType === 'order' && (
                        <>
                            <label>
                                Date
                                <input
                                    type="date"
                                    value={draft.date}
                                    style={inputStyle('date')}
                                    onChange={(e) => {
                                        setDraft({ ...draft, date: e.target.value });
                                        if (fieldErrors.date) setFieldErrors({ ...fieldErrors, date: undefined });
                                    }}
                                />
                                {fieldErrors.date && <div style={{ color: 'crimson' }}>{fieldErrors.date}</div>}
                            </label>

                            <label>
                                Total price
                                <input
                                    type="number"
                                    value={draft.totalPrice}
                                    style={inputStyle('totalPrice')}
                                    onChange={(e) => {
                                        setDraft({ ...draft, totalPrice: e.target.value });
                                        if (fieldErrors.totalPrice) {
                                            setFieldErrors({ ...fieldErrors, totalPrice: undefined });
                                        }
                                    }}
                                />
                                {fieldErrors.totalPrice && (
                                    <div style={{ color: 'crimson' }}>{fieldErrors.totalPrice}</div>
                                )}
                            </label>


                            <label>
                                Products
                                <input
                                    value={draft.products}
                                    style={inputStyle('products')}
                                    onChange={(e) => {
                                        setDraft({ ...draft, products: e.target.value });
                                        if (fieldErrors.products) {
                                            setFieldErrors({ ...fieldErrors, products: undefined });
                                        }
                                    }}
                                />
                                {fieldErrors.products && (
                                    <div style={{ color: 'crimson' }}>{fieldErrors.products}</div>
                                )}
                            </label>

                            <label>
                                Customer ID
                                <input
                                    type="number"
                                    value={draft.customerId}
                                    style={inputStyle('customerId')}
                                    onChange={(e) => {
                                        setDraft({ ...draft, customerId: e.target.value });
                                        if (fieldErrors.customerId) {
                                            setFieldErrors({ ...fieldErrors, customerId: undefined });
                                        }
                                    }}
                                />
                                {fieldErrors.customerId && (
                                    <div style={{ color: 'crimson' }}>{fieldErrors.customerId}</div>
                                )}
                            </label>

                        </>
                    )}

                    {entityType === 'customer' && (
                        <label>
                            Customer name
                            <input
                                value={draft.customerName}
                                style={inputStyle('customerName')}
                                onChange={(e) => {
                                    setDraft({ ...draft, customerName: e.target.value });
                                    if (fieldErrors.customerName) {
                                        setFieldErrors({ ...fieldErrors, customerName: undefined });
                                    }
                                }}
                            />
                            {fieldErrors.customerName && (
                                <div style={{ color: 'crimson' }}>{fieldErrors.customerName}</div>
                            )}
                        </label>

                    )}

                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={onSave} disabled={saving}>
                            {saving ? (isCreateMode ? 'Creating...' : 'Saving...') : (isCreateMode ? 'Create' : 'Save')}
                        </button>
                        <button onClick={cancelEdit} disabled={saving}>
                            Cancel
                        </button>
                    </div>

                </div>
            )}
        </div>
    );
}
