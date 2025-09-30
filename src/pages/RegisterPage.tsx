import { useForm, type SubmitHandler } from "react-hook-form";
import { Input } from "../components/Input";
import { FormField } from "../components/FormField";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { useNavigate } from "react-router";
import { URLS } from "../navigation/CONTANTS";
import { AuthService } from "../services/AuthService";
import { Container } from "../components/Container";
import { useState } from "react";
import { GuestMenu } from "../components/GuestMenu";
import { toRegisterDTO } from "../fp/authMappers";

type Inputs = {
    email: string;
    password: string;
    username: string;
    password2?: string;
};

export const RegisterForm = () => {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<Inputs>();

    const pwd = watch("password");

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setError("");
        try {
            const body = toRegisterDTO({
                username: data.username,
                email: data.email,
                password: data.password,
                password2: data.password2,
            });

            await new AuthService().register(body);
            navigate(URLS.LOGIN);
        } catch {
            setError("El email ya está en uso");
        }
    };

    return (
        <>
            <GuestMenu />
            <Container>
                <Card title="Registro" className="mx-5 my-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {error && <div className="text-red-500">{error}</div>}

                        <FormField>
                            <label htmlFor="username">Username</label>
                            <Input
                                type="text"
                                id="username"
                                {...register("username", { required: true })}
                            />
                            {errors.username && <span>Este campo es requerido</span>}
                        </FormField>

                        <FormField>
                            <label htmlFor="email">Email:</label>
                            <Input
                                type="text"
                                id="email"
                                {...register("email", { required: true })}
                            />
                            {errors.email && <span>Este campo es requerido</span>}
                        </FormField>

                        <FormField>
                            <label htmlFor="password">Contraseña:</label>
                            <Input
                                type="password"
                                id="password"
                                {...register("password", { required: true, minLength: 6 })}
                            />
                            {errors.password && <span>Este campo es requerido (mín. 6)</span>}
                        </FormField>

                        <FormField>
                            <label htmlFor="password2">Repite la contraseña</label>
                            <Input
                                type="password"
                                id="password2"
                                {...register("password2", {
                                    validate: (v) => v === pwd || "No coincide",
                                })}
                            />
                            {errors.password2 && <span>{errors.password2.message as string}</span>}
                        </FormField>

                        <Button
                            type="submit"
                            title={isSubmitting ? "Creando..." : "Guardar"}
                        />
                    </form>
                </Card>
            </Container>
        </>
    );
};
