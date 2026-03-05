import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export default function Private() {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        if (!store.token) {
            navigate("/login");
            return;
        }

        fetch(import.meta.env.VITE_BACKEND_URL + "/api/private", {
            headers: { Authorization: "Bearer " + store.token },
        })
            .then((r) => {
                if (r.status === 401) {
                    dispatch({ type: "logout" });
                    navigate("/login");
                }
                return r.json();
            })
            .then((data) => dispatch({ type: "set_user", payload: data }));
    }, []);

    const handleLogout = () => {
        dispatch({ type: "logout" });
        navigate("/login");
    };

    return (
        <div className="container mt-5">
            <div className="card bg-dark border-secondary p-4 text-center">
                <h2 className="text-warning">Private area</h2>
                <p className="text-white mt-3">
                    {store.user?.msg || "Loading..."}
                </p>
                <button className="btn btn-outline-danger mt-3" onClick={handleLogout}>
                    Log out
                </button>
            </div>
        </div>
    );
}