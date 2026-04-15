import { Outlet, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import AdminSignupPage from "./pages/AdminSignupPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import MyProfilePage from "./pages/MyProfilePage";
import NotFoundPage from "./pages/NotFoundPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import UserFormPage from "./pages/UserFormPage";
import UsersPage from "./pages/UsersPage";

const LayoutWrapper = () => {
  return (
    <ProtectedRoute>
      <AppLayout>
        <Outlet />
      </AppLayout>
    </ProtectedRoute>
  );
};

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <AdminSignupPage />
          </PublicRoute>
        }
      />

      <Route element={<LayoutWrapper />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/profile" element={<MyProfilePage />} />
        <Route
          path="/users"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager"]}>
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/signup"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/create"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/:id"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager", "user"]}>
              <UserDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/:id/edit"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager"]}>
              <UserFormPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
