'use client'
import { authClient } from '@/lib/auth-client'
import { redirect } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const SignIn = () => {
     const [email,setEmail]=useState("")
          const [password,setPassword]=useState("")

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
            e.preventDefault();
        const { data, error } = await authClient.signIn.email({
    email: email, // required
    password: password, // required
    //rememberMe: true,
    //callbackURL: "https://example.com/callback",
},{
        onRequest: (ctx) => {
            //show loading
            console.log('making request');
            
        },
        onSuccess: (ctx) => {
            //redirect to the dashboard or sign in page
            console.log("Login success..!");
            
             redirect('/dashboard')
        },
        onError: (ctx) => {
            // display the error message
            console.log(ctx.error.message,'ctx.error.message');
            
            alert(ctx.error.message);
        },
      });
    }
    return (
  <div className="flex items-center 
     justify-center h-screen ">
    <form onSubmit={handleSubmit} 
    className="flex flex-col gap-4 bg-zinc-800 p-4
     mx-auto items-center boder border-red-800 text-white"
    >
      <h1>SignIn</h1>
       
      
       <input
      type="text"
      value={email}
         className="border border-gray-400 rounded-md"
      onChange={(e)=>setEmail(e.target.value)}
      placeholder="Email"
      />
        <input
      type="text"
      value={password}
         className="border border-gray-400"
      onChange={(e)=>setPassword(e.target.value)}
      placeholder="Password"
      />
      <button type="submit">SignIn</button>
     
    </form>
   </div>
)
}

export default SignIn