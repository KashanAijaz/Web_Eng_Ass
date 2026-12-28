import { useState } from 'react';

export default function MenuTable({ dishes, onUpdateDish, onDeleteDish, busy }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({});
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  function startEdit(dish) {
    setEditingId(dish.id);
    setConfirmDeleteId(null);
    setDraft({
      name: dish.name,
      category: dish.category,
      price: String(dish.price),
      is_available: dish.is_available ? 1 : 0,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft({});
  }

  async function saveEdit(id) {
    if (!draft.name.trim() || !draft.category.trim() || Number(draft.price) <= 0) {
      return;
    }
    const ok = await onUpdateDish(id, {
      name: draft.name.trim(),
      category: draft.category.trim(),
      price: Number(draft.price),
      is_available: draft.is_available ? 1 : 0,
    });
    if (ok) cancelEdit();
  }

  async function confirmDelete(id) {
    const ok = await onDeleteDish(id);
    if (ok) setConfirmDeleteId(null);
  }

  return (
    <div id="admin-menu" className="admin-panel">
      <div className="admin-panel-head">
        <h2>Menu Management</h2>
        <span>{dishes.length} dishes in MySQL</span>
      </div>

      <div className="table-wrap">
        <table className="crud-table">
          <thead>
            <tr>
              <th>Dish</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dishes.map((dish) => {
              const isEditing = editingId === dish.id;
              const isConfirming = confirmDeleteId === dish.id;

              return (
                <tr key={dish.id}>
                  <td>
                    {isEditing ? (
                      <input
                        className="inline-input"
                        value={draft.name}
                        onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      />
                    ) : (
                      <strong>{dish.name}</strong>
                    )}
                  </td>

                  <td>
                    {isEditing ? (
                      <input
                        className="inline-input"
                        value={draft.category}
                        onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                      />
                    ) : (
                      <span className="cat-pill">{dish.category}</span>
                    )}
                  </td>

                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        min="1"
                        className="inline-input"
                        value={draft.price}
                        onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                      />
                    ) : (
                      `Rs. ${Number(dish.price).toLocaleString()}`
                    )}
                  </td>

                  <td>
                    {isEditing ? (
                      <select
                        className="inline-input"
                        value={draft.is_available}
                        onChange={(e) =>
                          setDraft({ ...draft, is_available: Number(e.target.value) })
                        }
                      >
                        <option value={1}>Available</option>
                        <option value={0}>Sold out</option>
                      </select>
                    ) : dish.is_available ? (
                      <span className="avail-badge">Available</span>
                    ) : (
                      <span className="sold-badge">Sold out</span>
                    )}
                  </td>

                  <td>
                    <div className="row-actions">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            className="btn-sm save"
                            disabled={busy}
                            onClick={() => saveEdit(dish.id)}
                          >
                            Save
                          </button>
                          <button type="button" className="btn-sm" onClick={cancelEdit}>
                            Cancel
                          </button>
                        </>
                      ) : isConfirming ? (
                        <>
                          <button
                            type="button"
                            className="btn-sm danger-solid"
                            disabled={busy}
                            onClick={() => confirmDelete(dish.id)}
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            className="btn-sm"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn-sm edit"
                            onClick={() => startEdit(dish)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-sm delete"
                            onClick={() => setConfirmDeleteId(dish.id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
