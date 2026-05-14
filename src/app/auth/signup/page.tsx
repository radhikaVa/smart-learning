'use client'
import { authClient } from '@/lib/auth-client'
import { redirect } from 'next/navigation'
import React, { useState } from 'react'

const SignUp = () => {
  const [name,setName]=useState("")
    const [email,setEmail]=useState("")
      const [password,setPassword]=useState("")

      async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const { data, error } = await authClient.signUp.email({
    name: name, // required
    email: email, // required
    password: password, // required
    // An optional URL to redirect to after the user signs up.
    //callbackURL: "/dashboard",
},
 {
        onRequest: (ctx) => {
            //show loading
            console.log('making request');
            
        },
        onSuccess: (ctx) => {
            //redirect to the dashboard or sign in page
             redirect('/dashboard')
        },
        onError: (ctx) => {
            // display the error message
            
            alert(ctx.error.message);
        },
      }
);
console.log(data,'data');
      }
      const handleGoogleSignUp=async()=>{
         const data = await authClient.signIn.social({
    provider: "google",
  });
  console.log(data,'data')
      }
  return (
  <div className="flex items-center 
     justify-center h-screen ">
    <form onSubmit={handleSubmit} 
    className="flex flex-col gap-4 bg-zinc-800 p-4
     mx-auto items-center boder border-red-800 text-white"
    >
      <h1>SignUp</h1>
       
      <input
      type="text"
      value={name}
      className="border border-gray-400 rounded-xl"
      onChange={(e)=>setName(e.target.value)}
      placeholder="Name"
      />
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
      <button type="submit">SignUp</button>
      <h1>OR</h1>
      <button onClick={handleGoogleSignUp}>SignUp with Google</button>
     
    </form>
   </div>
)}

export default SignUp