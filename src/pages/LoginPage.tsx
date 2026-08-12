import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { LoginFormData, LoginFormErrors } from "../types";

function LoginPage() {
    const [formData, setFormData] = useState<LoginFormData>({
        email: "",
        password: "",
    });

    const [formDataError, setFormDataError] = useState<LoginFormErrors>({
        email: "",
        password: "",
    });
    const navigate = useNavigate();

    const validateForm = (): boolean => {
        const errors: LoginFormErrors = {
            email: "",
            password: "",
        };
        let isValid = true;
        if (!formData.email.trim()) {
            errors.email = "Email is required";
            isValid = false;
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            errors.email = "Please enter a valid email";
            isValid = false;
        }

        if (!formData.password.trim()) {
            errors.password = "Password is required";
            isValid = false;
        }
        setFormDataError(errors);
        return isValid;
    };

    const handleLogin = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (!validateForm()) return;
        navigate("/dashboard");
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <form className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="mb-2 text-3xl font-bold text-center text-gray-800">
                    Login Form
                </h1>
                <div className="mb-4">
                    <label className="mb-1 block font-medium">
                        Email
                    </label>
                    <input
                        placeholder="Enter your email"
                        className="w-full rounded-lg border p-2 outline-none "
                        value={formData.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setFormData({ ...formData, email: e.target.value })
                            setFormDataError({ ...formDataError, email: "" })
                        }}
                    />
                    {formDataError.email && (
                        <p className="mt-1 text-sm text-red-500">
                            {formDataError.email}
                        </p>
                    )}
                </div>
                <div className="mb-4">
                    <label className="mb-1 block font-medium">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full rounded-lg border p-2 outline-none "
                        value={formData.password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setFormData({ ...formData, password: e.target.value })
                            setFormDataError({ ...formDataError, password: "" })
                        }}
                        onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                            console.log("Key pressed:", e.key);
                            if (e.key === "Enter") {
                                handleLogin(e as unknown as React.MouseEvent<HTMLButtonElement>);
                            }
                        }}
                    />
                    {formDataError.password && (
                        <p className="mt-1 text-sm text-red-500">
                            {formDataError.password}
                        </p>
                    )}
                </div>
                <button className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700"
                    onClick={handleLogin}
                >
                    Submit
                </button>
            </form>
        </div>
    )

}
export default LoginPage;
