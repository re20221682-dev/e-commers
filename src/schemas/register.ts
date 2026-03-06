import * as z from 'zod';
import { string } from 'zod';

export const registerSchema = z.object({
    name: string().nonempty("name is required").min(3),
    email: string().nonempty("email is required").email(),
    password: string().nonempty("password is required").min(6),
    rePassword: string().nonempty("rePassword is required").min(6),
    phone: string().nonempty("phone is required"),
})
.refine(
    (data)=> {
        return data.password === data.rePassword;
    },
    {
        message: "password do not match",
        path:["rePassword"],
    },
);

export const loginSchema = z.object ({
    email : z.email(),
    password : z.string().nonempty().min(8),
})

export type LoginDataType = z.infer< typeof loginSchema >