import { useForm, type SubmitHandler } from "react-hook-form";
import { Input } from "../components/Input";
import { FormField } from "../components/FormField";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { useNavigate } from "react-router";
import { URLS } from "../navigation/CONTANTS";
import { AuthService } from "../services/AuthService";
import { Container } from "../components/Container";
import { useAuth } from "../hooks/useAuth";
import { GuestMenu } from "../components/GuestMenu";
import { TokenStorage } from "../services/tokenStorage";
import { toLoginDTO } from "../fp/authMappers";
import type { MeSummaryResponse } from "../models/User";

type Inputs = { username: string; password: string };

const isAdmin = (role?: MeSummaryResponse["role"]) => role === "admin";
const nextRoute = (role?: MeSummaryResponse["role"]) =>
    isAdmin(role) ? URLS.ADMIN : URLS.HOME;
/* ============================================================= */

export const LoginForm = () => {
    const navigate = useNavigate();
    const { doLogin } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<Inputs>();

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        try {
            const body = toLoginDTO({ username: data.username, password: data.password });

            const me = await new AuthService().login(body);

            const access = TokenStorage.getAccess()!;
            const refresh = TokenStorage.getRefresh()!;
            doLogin({ access_token: access, refresh_token: refresh, email: me.email });

            navigate(nextRoute(me.role));
        } catch {
            alert("Credenciales inválidas");
        }
    };

    return (
        <>
            <GuestMenu />
            <Container>
                <Card title="Iniciar sesión" className="mx-5 my-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <FormField>
                            <label htmlFor="username">Username:</label>
                            <Input
                                type="text"
                                id="username"
                                {...register("username", { required: true })}
                            />
                            {errors.username && <span>Este campo es requerido</span>}
                        </FormField>

                        <FormField>
                            <label htmlFor="password">Contraseña:</label>
                            <Input
                                type="password"
                                id="password"
                                {...register("password", { required: true })}
                            />
                            {errors.password && <span>Este campo es requerido</span>}
                        </FormField>

                        <Button
                            type="submit"
                            title={isSubmitting ? "Ingresando..." : "Guardar"}
                        />
                    </form>
                </Card>
            </Container>
        </>
    );
};
