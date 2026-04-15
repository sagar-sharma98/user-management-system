import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoadingView from "../components/LoadingView";
import MessageBox from "../components/MessageBox";
import PageHeader from "../components/PageHeader";
import PaginationBox from "../components/PaginationBox";
import { useAuth } from "../context/AuthContext";
import apiClient from "../services/api";

const UsersPage = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchText, setSearchText] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const loadUsers = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const params = new URLSearchParams();
      params.set("page", pageNumber);
      params.set("limit", 8);
      if (searchValue) {
        params.set("search", searchValue);
      }
      if (roleFilter) {
        params.set("role", roleFilter);
      }
      if (statusFilter) {
        params.set("status", statusFilter);
      }

      const response = await apiClient.get(`/users?${params.toString()}`);
      setUsers(response.data.data.users);
      setPageData(response.data.data.pagination);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Users load failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [pageNumber, searchValue, roleFilter, statusFilter]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setPageNumber(1);
    setSearchValue(searchText);
  };

  const handleReset = () => {
    setSearchText("");
    setSearchValue("");
    setRoleFilter("");
    setStatusFilter("");
    setPageNumber(1);
  };

  const handleDeleteUser = async (id) => {
    const isConfirmed = window.confirm("Do you want to deactivate this user?");

    if (!isConfirmed) {
      return;
    }

    try {
      await apiClient.delete(`/users/${id}`);
      loadUsers();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Delete failed");
    }
  };

  if (isLoading && !users.length) {
    return <LoadingView text="Loading users..." />;
  }

  return (
    <div className="page-content">
      <PageHeader
        title="Users"
        description="View, search and manage user records with role based access."
        action={
          user?.role === "admin" ? (
            <Link to="/users/signup" className="primary-button link-button">
              Create Account
            </Link>
          ) : null
        }
      />

      <MessageBox text={errorMessage} type="error" />

      <div className="panel-box">
        <div className="panel-title-row">
          <h3>User Filters</h3>
          <p className="panel-helper-text">Search by identity details and narrow the list by role or status.</p>
        </div>
        <form className="filters-row" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search by name, email or username"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
            <option value="">All Roles</option>
            {user?.role === "admin" ? <option value="admin">Admin</option> : null}
            <option value="manager">Manager</option>
            <option value="user">User</option>
          </select>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button className="primary-button">Search</button>
          <button type="button" className="secondary-button" onClick={handleReset}>
            Reset
          </button>
        </form>
      </div>

      <div className="stats-strip">
        <div className="stats-strip-item">
          <span className="mini-label">Showing</span>
          <strong>{users.length}</strong>
        </div>
        <div className="stats-strip-item">
          <span className="mini-label">Total Records</span>
          <strong>{pageData?.totalUsers || 0}</strong>
        </div>
        <div className="stats-strip-item">
          <span className="mini-label">Current Page</span>
          <strong>{pageData?.currentPage || 1}</strong>
        </div>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length ? (
              users.map((item) => (
                <tr key={item._id}>
                  <td>
                    <div className="table-primary-cell">
                      <span className="table-avatar">{item.fullName?.charAt(0) || "U"}</span>
                      <div>
                        <p className="table-main-text">{item.fullName}</p>
                        <p className="table-sub-text">{item.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>{item.email}</td>
                  <td>{item.userName}</td>
                  <td>
                    <span className="badge neutral-badge capitalize-text">{item.role}</span>
                  </td>
                  <td>
                    <span
                      className={`badge ${item.status === "active" ? "success-badge" : "warning-badge"} capitalize-text`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/users/${item._id}`} className="table-link">
                        View
                      </Link>
                      <Link to={`/users/${item._id}/edit`} className="table-link">
                        Edit
                      </Link>
                      {user?.role === "admin" ? (
                        <button className="table-button danger-text" onClick={() => handleDeleteUser(item._id)}>
                          Delete
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-cell">
                  No users found for the current filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PaginationBox pageData={pageData} onPageChange={setPageNumber} />
    </div>
  );
};

export default UsersPage;
