import { Link, useNavigate } from "react-router";
import { Button } from "./Button";
import { URLS } from "../navigation/CONTANTS";

export const AdminMenu = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        navigate(URLS.LOGIN);
    };
    return (
        <nav className="bg-gray-100 p-4 flex justify-between items-center shadow-sm mb-6">
            <div className="flex space-x-4">
                <Link to={URLS.ADMIN} className="text-blue-600 hover:text-black font-medium">Dashboard</Link>
            </div>
            <Button title="Cerrar sesión" variant="danger" onClick={logout} />
        </nav>
    );
};