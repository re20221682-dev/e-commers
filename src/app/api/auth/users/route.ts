import axios from "axios";
import { NextRequest, NextResponse } from "next/server";


export async function Get (req : NextRequest) {

    let {data} = await axios.get("https://ecommerce.routemisr.com/api/v1/products")

    return NextResponse.json(data)
}