import {connectDB} from "@/lib/db"
import User from "@/models/User"

import { NextResponse } from "next/server"

export async function POST(req){
    try{
        await connectDB()
        const {username,email,password}=await req.json()
        if(!username || !email || !password ){
            return NextResponse.json(
                {message:"Must fill the input"},
                {status:400}
            )
        }
        const user= await User.findOne({email})
        if(!user){
            return NextResponse.json(
                {message:"Cannot find the user"},
                {status:404}
            )
        }
        if(password !=user.password){
            return NextResponse.json(
        { message: "Invalid password" },
        { status: 401 }
      );
        }
        return NextResponse.json(
            {message:"user loged in successfully"},
            {status:200}
        )
        
    }catch(err){
        return NextResponse.json(
            {message:err.message},
            {status:500}
        )
    }

}