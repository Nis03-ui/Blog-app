import {connectDB} from "@/lib/db"
import User from '@/models/User'
import bcrypt from "bcrypt"
import { NextResponse } from "next/server"


export async function POST(req) {
    try{
        await connectDB()
        const {username,email,password}=await req.json();
        if(!username || ! email || !password){
            return NextResponse.json(
                {message:"Must fill the inputs"},
                {status:400}
            )
        }
        //Existing user
        const existingUser=await User.findOne({ email })

        if(existingUser){
            return NextResponse.json(
                {message:'User already exists'},
                {status:409}
            )
        }

        const hashedPassword=await bcrypt.hash(password,10)

        const user=await User.create({
            username,
            email,
            password:hashedPassword

        })

        if(!user){
            return NextResponse.json(
                {message:"Error creating an user"},
                {status:401}
            )
        }
        return NextResponse.json(
            {message:"User created successfully"},
            {status:201}
        )

    }catch(err){
        return NextResponse.json(
            {message:err.message},
            {status:500}
        )

    }
    
}