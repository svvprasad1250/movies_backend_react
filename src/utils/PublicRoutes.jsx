import { Navigate, Outlet } from "react-router-dom";

function PublicRoute({ isAuthenticated }) {
    return !isAuthenticated ? <Outlet /> : <Navigate to="/" />;
}

export default PublicRoute;
