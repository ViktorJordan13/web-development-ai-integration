import { Link, Outlet, useLocation, useNavigate } from "react-router";

export default function Root() {
    const navigate = useNavigate();

    // Root se rerenderira pri sekoja promena na strana -> nav-ot e sekogas tocen (posle login/logout)
    useLocation();

    const isLoggedIn = Boolean(localStorage.getItem("token"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <>
            <nav>
                {isLoggedIn ? (
                    <>
                        <Link to="/">Home</Link>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                )   :
                    <Link to="/login">Login</Link>
            }
            </nav>

            <Outlet />
        </>
    );
}