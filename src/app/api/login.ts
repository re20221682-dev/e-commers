"use server"
import { LoginDataType } from '@/schemas/register';
import { cookies } from 'next/headers';

export async function MyLogin(values : LoginDataType) {

        let res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
            body: JSON.stringify(values),
            method: "POST" ,
            headers : {
                "content-type" : "application/json"
            }
        })

        let finalRes = await res.json()

        let myCookies = await cookies()
        myCookies.set("token" , finalRes.token , {
            maxAge : 60 * 60 * 24 ,
            httpOnly : true, 
            sameSite : "strict"
        })
        console.log(finalRes);
    }