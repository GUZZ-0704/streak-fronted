import { Route, Routes } from "react-router";
import { LoginForm } from "../pages/LoginPage";
import { URLS } from "./CONTANTS";
import { RegisterForm } from "../pages/RegisterPage";
import HomeUser from "../pages/HomeUser";
import AdminHomePage from "../pages/AdminHomePage";

const RouterConfig = () => {
    return (
        <Routes>
            <Route path={URLS.HOME} element={<HomeUser />} />
            <Route path={URLS.LOGIN} element={< LoginForm />} />
            <Route path={URLS.REGISTER} element={< RegisterForm />} />
            <Route path={URLS.ADMIN} element={< AdminHomePage/>} />
        </Routes>
    );
}
export default RouterConfig;