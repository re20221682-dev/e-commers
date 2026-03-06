"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Controller, useForm } from 'react-hook-form';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/schemas/register';
import { useRouter } from 'next/navigation';
import { RegisterType } from '@/types/register.type';
import { registerFormInput } from '@/constans/register-inputs';
import { register } from '../../api/register';


export default function Register() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { handleSubmit, control } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            phone: "",
        },
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterType) => {
        setLoading(true);
        const res = await register(data);
        if (res) {
            router.push("/login");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-200 ">
            <div className="w-full max-w-md px-8 py-5 bg-blue-950 rounded-xl shadow-lg mt-5 ">
                <h1 className="text-3xl font-bold text-white mb-6 text-center">Register</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup className="">
                        {registerFormInput.map(({ name, placeholder }, ind) => (
                            <Controller
                                key={ind}
                                name={name}
                                control={control}
                                render={({ fieldState, field }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={name} className="text-white">
                                            {name}
                                        </FieldLabel>
                                        <Input
                                            id={name}
                                            placeholder={placeholder}
                                            aria-invalid={fieldState.invalid}
                                            {...field}
                                            className="bg-white text-gray-700 font-bold placeholder-gray-400 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                        />
                                        <FieldError errors={[fieldState.error]} className="text-red-500" />
                                    </Field>
                                )}
                            />
                        ))}

                        <Button
                            disabled={loading}
                            className="w-full py-3 mt-4 text-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 transition-colors"
                        >
                            {loading ? "Submitting..." : "Register"}
                        </Button>
                    </FieldGroup>
                </form>
            </div>
        </div>
    );
}