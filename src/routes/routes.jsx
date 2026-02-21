import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../components/pages/login";
import ProtectedRoutes from "../utils/protectedRoutes";
import Home from "../components/pages/home";
import Movies from "../components/pages/movies";
import MovieDetail from "../components/singlemovie/singlemovie";
import Signup from "../components/pages/signup";
import PublicRoute from "../utils/PublicRoutes";
import { useAuth } from "../context/authContext/authContext";

function AppRoutes(){
    const {currentUser} = useAuth();
    const isAuthenticated = !!currentUser;
    return(
        <Routes>
            <Route element={<PublicRoute/>}  >
                <Route path="/login" element={ isAuthenticated ? <Navigate to={'/'}/> : <Login/> } />
                <Route path="/signup" element={isAuthenticated ? <Navigate to={"/"} /> : <Signup/>} />
            </Route>
            <Route element={<ProtectedRoutes isAuthenticated={isAuthenticated} />} >
                <Route path="/" element={<Home/>} />
                <Route path="/movies" element={<Movies/>} />
                <Route path="/movies/:id" element={<MovieDetail/>} />
                <Route path="*" element={<div>Page Not Found</div>} />
            </Route>
        </Routes>
    )
}

export default AppRoutes;