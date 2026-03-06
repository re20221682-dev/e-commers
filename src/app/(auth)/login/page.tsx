"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginSchema } from "@/schemas/register";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { loginType } from "@/types/Login.type";
import { signIn } from "next-auth/react";

export default function Login() {
    const form = useForm({
        defaultValues: {
            email: "",
            password: ""
        },
        resolver: zodResolver(loginSchema)
    });

    async function handelLogin(values: loginType) {
        signIn("credentials", { ...values, redirect: true, callbackUrl: "/" });
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
            <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8">
                <h1 className="text-3xl font-bold text-blue-950  text-center mb-6">Welcome Back</h1>
                <p className="text-center text-gray-500 mb-8">Login to your account</p>

                <form onSubmit={form.handleSubmit(handelLogin)} className="space-y-5">
                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Controller
                        name="password"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                                <Input
                                    type="password"
                                    {...field}
                                    id={field.name}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Button className="w-full hover:bg-blue-700 text-white text-lg py-3 rounded-lg transition-colors text-shadow-blue-950">
                        Log In
                    </Button>
                </form>

                <p className="text-center text-gray-500 mt-6 text-sm">
                    Don't have an account? <a href="/register" className="text-blue-600 hover:underline">Sign up</a>
                </p>
            </div>
        </div>
    );

}


