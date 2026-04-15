import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AppLayout = ({ children }) => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { label: "Dashboard", path: "/", show: true },
    { label: "Users", path: "/users", show: user?.role === "admin" || user?.role === "manager" },
    { label: "Create Accounts", path: "/users/signup", show: user?.role === "admin" },
    { label: "My Profile", path: "/profile", show: true },
  ];

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <aside className="side-panel">
        <div>
          <div className="brand-box">
            <div className="brand-mark-row">
              <div className="brand-mark">UM</div>
              <div>
                <p className="brand-small-text">Enterprise Suite</p>
                <h1 className="brand-name">User Management</h1>
              </div>
            </div>
            <p className="brand-note-text">
              Secure access control, profile handling and administration workspace.
            </p>
          </div>

          <p className="menu-section-title">Workspace</p>
          <nav className="menu-box">
            {menuItems
              .filter((item) => item.show)
              .map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => (isActive ? "menu-link active-menu" : "menu-link")}
                >
                  {item.label}
                </NavLink>
              ))}
          </nav>
        </div>

        <div className="logged-user-box">
          <p className="logged-user-label">Signed in as</p>
          <p className="logged-user-name">{user?.fullName}</p>
          <p className="logged-user-role capitalize-text">{user?.role}</p>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-panel">
        <div className="main-content-wrap">{children}</div>
      </main>
    </div>
  );
};

export default AppLayout;
