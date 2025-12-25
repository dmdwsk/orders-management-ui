export default function ConfirmDeleteModal({
                                               onConfirm,
                                               onCancel,
                                               error,
                                           }) {
    return (
        <div className="modal-backdrop">
            <div className="modal">
                <h3>Confirm deletion</h3>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <p>Are you sure you want to delete this entity? </p>

                <div className="modal-actions">
                    <button onClick={onConfirm}>
                        Delete
                    </button>

                    <button onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
