'use client'
import AuthButton from '@/app/components/auth/AuthButton'
import AuthInput from '@/app/components/auth/AuthInput'
import { authClient } from '@/lib/auth-client'
import { redirect, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

type SignUpFormData={
  name: string;
  email:string;
  password:string;
}

const SignUp = () => {
   const [loading,setLoading]=useState(false)
  //   const [email,setEmail]=useState("")
  //     const [password,setPassword]=useState("")
  const {
    register,
    handleSubmit,
    reset,
    formState:{errors}
  }=useForm<SignUpFormData>({mode:'onBlur'});
      const router=useRouter();
const onSubmit=async(data:SignUpFormData)=>{
  setLoading(true);
const response= await authClient.signUp.email({
    name: data.name, // required
    email: data.email, // required
    password: data.password, // required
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
            setLoading(false)
            router.refresh();
             router.push('/dashboard')
        },
        onError: (ctx) => {
            // display the error message
            
            alert(ctx.error.message);
        },
      }
);
}
//       async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
//         e.preventDefault();
//         if(!name || !email || !password){
//    alert("All fields are required")
//    return;
// }
//         const { data, error } = await authClient.signUp.email({
//     name: name, // required
//     email: email, // required
//     password: password, // required
//     // An optional URL to redirect to after the user signs up.
//     //callbackURL: "/dashboard",
// },
//  {
//         onRequest: (ctx) => {
//             //show loading
//             console.log('making request');
            
//         },
//         onSuccess: (ctx) => {
//             //redirect to the dashboard or sign in page
//              router.push('/dashboard')
//         },
//         onError: (ctx) => {
//             // display the error message
            
//             alert(ctx.error.message);
//         },
//       }
// );
// console.log(data,'data');
//       }
      const handleGoogleSignUp=async()=>{
         const data = await authClient.signIn.social({
    provider: "google",
  });
  console.log(data,'data')
      }
  return (
  <div className="flex items-center 
     justify-center h-screen ">
    <form onSubmit={handleSubmit(onSubmit)} 
    className="flex flex-col gap-4 bg-zinc-800 p-4
     mx-auto items-center text-white"
    >
      <h1>SignUp</h1>
       
      {/* <input
      type="text"
      value={name}
      className="border border-gray-400 rounded-md p-2"
      onChange={(e)=>setName(e.target.value)}
     
      placeholder="Name"
      /> */}
      <AuthInput<SignUpFormData>
      name='name'
      type='text'
       placeholder="Enter Your Name"
       register={register}
       error={errors.name}
      />
      
       {/* <input
      type="text"
      value={email}
         className="border border-gray-400 rounded-md p-2"
      onChange={(e)=>setEmail(e.target.value)}
      placeholder="Email"
      /> */}
         <AuthInput<SignUpFormData>
      name='email'
      type='text'
       placeholder="Enter Your Email"
       register={register}
       error={errors.name}
      />
        {/* <input
      type="password"
      value={password}
         className="border border-gray-400 rounded-md p-2"
      onChange={(e)=>setPassword(e.target.value)}
      placeholder="Password"
      /> */}
         <AuthInput<SignUpFormData>
      name='password'
      type='password'
       placeholder="Enter Your Password"
       register={register}
       error={errors.name}
      />
      {/* <button 
      type="submit"
      disabled={loading}
      className="bg-green-500 hover:bg-violet-600 focus:outline-2 p-2 cursor-pointer
      focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 rounded-lg">
   {loading ? "Loading..." : "Signup"}
     </button> */}
    <AuthButton 
    loading={loading}
    text="SignUp"
    />
      <h1>OR</h1>
      <button
      type='button'
      onClick={handleGoogleSignUp}
      className='cursor-pointer'
      >SignUp with Google</button>
     
    </form>
   </div>
)}

export default SignUp