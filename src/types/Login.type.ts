import { loginSchema } from "@/schemas/register";
import z from "zod";

export type loginType = z.infer<typeof loginSchema>
