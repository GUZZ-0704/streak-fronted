import { useEffect } from "react";
import { useNavigate } from "react-router";
import { URLS } from "../navigation/CONTANTS";

export const useAuthGuard = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const accessToken = localStorage.getItem("access_token");
        if (!accessToken) {
            navigate(URLS.LOGIN);
        }
    }, [navigate]);
};
