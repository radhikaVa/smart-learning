'use client'
import AuthButton from '@/app/components/auth/AuthButton'
import AuthInput from '@/app/components/auth/AuthInput'
import { authClient } from '@/lib/auth-client'
import { redirect, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

type SignInProps={
  email: string;
  password: string
}

const SignIn = () => {
  const [loading,setLoading]=useState(false);
  const router=useRouter();
    //  const [email,setEmail]=useState("")
    //       const [password,setPassword]=useState("")
const{
  register,
  handleSubmit,
  reset,
  formState:{errors}
}=useForm<SignInProps>({mode:'onBlur'})

const onSubmit=async(data:SignInProps)=>{
  setLoading(true);
  const response = await authClient.signIn.email({
    email: data.email, // required
    password: data.password, // required
   
},{
        onRequest: (ctx) => {
            //show loading
            console.log('making request');
            
        },
        onSuccess: (ctx) => {
            //redirect to the dashboard or sign in page
            console.log("Login success..!");
            setLoading(false);
            router.refresh();
             router.push('/dashboard')
        },
        onError: (ctx) => {
            // display the error message
            console.log(ctx.error.message,'ctx.error.message');
            
            alert(ctx.error.message);
        },
      });
}
//     async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
//             e.preventDefault();
//         const { data, error } = await authClient.signIn.email({
//     email: email, // required
//     password: password, // required
   
// },{
//         onRequest: (ctx) => {
//             //show loading
//             console.log('making request');
            
//         },
//         onSuccess: (ctx) => {
//             //redirect to the dashboard or sign in page
//             console.log("Login success..!");
            
//              redirect('/dashboard')
//         },
//         onError: (ctx) => {
//             // display the error message
//             console.log(ctx.error.message,'ctx.error.message');
            
//             alert(ctx.error.message);
//         },
//       });
//     }
    return (
  <div className="flex items-center 
     justify-center h-screen ">
    <form onSubmit={handleSubmit(onSubmit)} 
    className="flex flex-col gap-4 bg-zinc-800 p-4
     mx-auto items-center  text-white"
    >
      <h1>SignIn</h1>
       <AuthInput<SignInProps>
       name='email'
       type="text"
       placeholder="Enter Your Email"
       register={register}
       error={errors.email}
       />
      
       {/* <input
      type="text"
      value={email}
         className="border border-gray-400 rounded-md p-2"
      onChange={(e)=>setEmail(e.target.value)}
      placeholder="Email"
      /> */}
      <AuthInput<SignInProps>
       name='password'
       type="password"
       placeholder="Enter Your Password"
       register={register}
       error={errors.password}
       />
        {/* <input
      type="password"
      value={password}
         className="border border-gray-400 rounded-md  p-2"
      onChange={(e)=>setPassword(e.target.value)}
      placeholder="Password"
      /> */}
      {/* <button className="bg-green-500 hover:bg-violet-600 focus:outline-2 p-2 cursor-pointer
      focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 rounded-lg">
 SignIn
     </button> */}
     <AuthButton
     loading={loading}
     text='SignIn'
     />
    </form>
   </div>
)
}

export default SignIn