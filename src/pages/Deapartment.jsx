import { useState, useEffect } from "react";
import { Modal, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import {
    getDepartments,
    addDepartment,
    updateDepartment,
    deleteDepartment,
} from "../api/axios";
import Navbar from "../components/Navbar";
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiLayers } from "react-icons/fi";

const DEFAULT_FORM = { name: "", code: "" };

function Department() {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    // Add modal
    const [showAdd, setShowAdd] = useState(false);
    const [addForm, setAddForm] = useState(DEFAULT_FORM);
    const [addLoading, setAddLoading] = useState(false);

    // Edit modal
    const [showEdit, setShowEdit] = useState(false);
    const [editForm, setEditForm] = useState(DEFAULT_FORM);
    const [editId, setEditId] = useState(null);
    const [editLoading, setEditLoading] = useState(false);

    // Delete confirmation
    const [showDelete, setShowDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const fetchDepartments = async () => {
        setLoading(true);
        try {
            const res = await getDepartments();
            setDepartments(res.data.data?.data || []);
        } catch {
            toast.error("Failed to load departments.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    // ── Add ──────────────────────────────────
    const handleAddSubmit = async (e) => {
        e.preventDefault();
        if (!addForm.name || !addForm.code) {
            toast.warning("Name and Code are required.");
            return;
        }
        setAddLoading(true);
        try {
            await addDepartment({
                company_ids: [1],
                branch_id: 1,
                name: addForm.name,
                code: addForm.code,
            });
            toast.success("Department added successfully!");
            setShowAdd(false);
            setAddForm(DEFAULT_FORM);
            fetchDepartments();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add department.");
        } finally {
            setAddLoading(false);
        }
    };

    // ── Edit ─────────────────────────────────
    const openEdit = (dept) => {
        setEditId(dept.id);
        setEditForm({ name: dept.name, code: dept.code || "" });
        setShowEdit(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        if (!editForm.name || !editForm.code) {
            toast.warning("Name and Code are required.");
            return;
        }
        setEditLoading(true);
        try {
            await updateDepartment(editId, {
                name: editForm.name,
                code: editForm.code,
            });
            toast.success("Department updated successfully!");
            setShowEdit(false);
            fetchDepartments();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update department.");
        } finally {
            setEditLoading(false);
        }
    };

    // ── Delete ───────────────────────────────
    const openDelete = (id) => {
        setDeleteId(id);
        setShowDelete(true);
    };

    const handleDelete = async () => {
        setDeleteLoading(true);
        try {
            await deleteDepartment(deleteId);
            toast.success("Department deleted.");
            setShowDelete(false);
            fetchDepartments();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete.");
        } finally {
            setDeleteLoading(false);
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return "—";
        return new Date(dateStr).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const filtered = departments.filter((d) =>
        d.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app-layout">
            <Navbar />

            <main className="main-content">
                {/* Page Header */}
                <div className="page-header">
                    <div className="page-title">
                        <FiLayers className="page-icon" />
                        <div>
                            <h1>Departments</h1>
                            <p>Manage your organisation's departments</p>
                        </div>
                    </div>
                    <button className="btn-primary-custom" onClick={() => setShowAdd(true)}>
                        <FiPlus />
                        Add Department
                    </button>
                </div>

                {/* Stats */}
                <div className="stats-row">
                    <div className="stat-card">
                        <span className="stat-value">{departments.length}</span>
                        <span className="stat-label">Total Departments</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">
                            {departments.filter((d) => d.is_active).length}
                        </span>
                        <span className="stat-label">Active</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">
                            {departments.filter((d) => !d.is_active).length}
                        </span>
                        <span className="stat-label">Inactive</span>
                    </div>
                </div>

                {/* Table Card */}
                <div className="table-card">
                    <div className="table-toolbar">
                        <div className="search-box">
                            <FiSearch />
                            <input
                                type="text"
                                placeholder="Search departments..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">
                            <Spinner animation="border" variant="primary" />
                            <p>Loading departments...</p>
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="empty-state">
                            <FiLayers size={48} />
                            <p>No departments found.</p>
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="dept-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Company ID</th>
                                        <th>Name</th>
                                        <th>Code</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                        <th>Updated</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((dept, index) => (
                                        <tr key={dept.id}>
                                            <td className="text-muted">{index + 1}</td>
                                            <td>
                                                <span className="company-badge">{dept.company_id}</span>
                                            </td>
                                            <td className="dept-name">{dept.name}</td>
                                            <td>
                                                <code className="code-badge">{dept.code || "—"}</code>
                                            </td>
                                            <td>
                                                <span className={`status-badge ${dept.is_active ? "active" : "inactive"}`}>
                                                    {dept.is_active ? "Active" : "Inactive"}
                                                </span>
                                            </td>
                                            <td className="text-muted">{formatDate(dept.created_at)}</td>
                                            <td className="text-muted">{formatDate(dept.updated_at)}</td>
                                            <td>
                                                <div className="action-btns">
                                                    <button
                                                        className="btn-icon edit"
                                                        onClick={() => openEdit(dept)}
                                                        title="Edit"
                                                    >
                                                        <FiEdit2 size={14} />
                                                    </button>
                                                    <button
                                                        className="btn-icon delete"
                                                        onClick={() => openDelete(dept.id)}
                                                        title="Delete"
                                                    >
                                                        <FiTrash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            {/* ── Add Modal ─────────────────────────── */}
            <Modal show={showAdd} onHide={() => setShowAdd(false)} centered>
                <Modal.Header closeButton className="modal-header-custom">
                    <Modal.Title>
                        <FiPlus className="me-2" />
                        Add Department
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="modal-body-custom">
                    <form id="addForm" onSubmit={handleAddSubmit}>
                        <div className="form-group-custom">
                            <label>Department Name <span className="required">*</span></label>
                            <input
                                type="text"
                                placeholder="e.g. Engineering"
                                value={addForm.name}
                                onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                            />
                        </div>
                        <div className="form-group-custom">
                            <label>Department Code <span className="required">*</span></label>
                            <input
                                type="text"
                                placeholder="e.g. ENG-01"
                                value={addForm.code}
                                onChange={(e) => setAddForm({ ...addForm, code: e.target.value })}
                            />
                        </div>
                        <p className="modal-note">
                            Company ID and Branch ID will be set to <strong>1</strong> by default.
                        </p>
                    </form>
                </Modal.Body>
                <Modal.Footer className="modal-footer-custom">
                    <button className="btn-cancel" onClick={() => setShowAdd(false)}>
                        Cancel
                    </button>
                    <button className="btn-submit" form="addForm" type="submit" disabled={addLoading}>
                        {addLoading ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                        {addLoading ? "Adding..." : "Add Department"}
                    </button>
                </Modal.Footer>
            </Modal>

            {/* ── Edit Modal ────────────────────────── */}
            <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
                <Modal.Header closeButton className="modal-header-custom">
                    <Modal.Title>
                        <FiEdit2 className="me-2" />
                        Edit Department
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="modal-body-custom">
                    <form id="editForm" onSubmit={handleEditSubmit}>
                        <div className="form-group-custom">
                            <label>Department Name <span className="required">*</span></label>
                            <input
                                type="text"
                                placeholder="e.g. Engineering"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            />
                        </div>
                        <div className="form-group-custom">
                            <label>Department Code <span className="required">*</span></label>
                            <input
                                type="text"
                                placeholder="e.g. ENG-01"
                                value={editForm.code}
                                onChange={(e) => setEditForm({ ...editForm, code: e.target.value })}
                            />
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer className="modal-footer-custom">
                    <button className="btn-cancel" onClick={() => setShowEdit(false)}>
                        Cancel
                    </button>
                    <button className="btn-submit" form="editForm" type="submit" disabled={editLoading}>
                        {editLoading ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                        {editLoading ? "Saving..." : "Save Changes"}
                    </button>
                </Modal.Footer>
            </Modal>

            {/* ── Delete Confirm Modal ──────────────── */}
            <Modal show={showDelete} onHide={() => setShowDelete(false)} centered size="sm">
                <Modal.Header closeButton className="modal-header-custom">
                    <Modal.Title>Confirm Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body className="modal-body-custom text-center">
                    <div className="delete-icon-wrap">
                        <FiTrash2 size={32} />
                    </div>
                    <p>Are you sure you want to delete this department? This action cannot be undone.</p>
                </Modal.Body>
                <Modal.Footer className="modal-footer-custom">
                    <button className="btn-cancel" onClick={() => setShowDelete(false)}>
                        Cancel
                    </button>
                    <button className="btn-danger-custom" onClick={handleDelete} disabled={deleteLoading}>
                        {deleteLoading ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                        {deleteLoading ? "Deleting..." : "Delete"}
                    </button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default Department;