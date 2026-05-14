'use client'
import { useForm } from 'react-hook-form';

   type FormData={
        name: string;
        email: string;
        password: string;
    } 
const Signup = () => {
 const {
    register,
    handleSubmit,
    reset,
    formState:{errors}
 }=useForm<FormData>({mode:'onBlur'});
 
 const onSubmit=(data:FormData)=>{
    
    console.log(data); reset()}
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <label>Name</label>
        
        <input
        placeholder='Enter Your name'
        {...register('name',{
            required:"Name is required",
            minLength:{
                value:3,
                message:'Name must be atleast 3 characters'
            }
        })}
        />
        {
            errors.name&&(
                <p>{errors.name.message}</p>
            )
        }
          <label>Email</label>
          <input
        placeholder='Enter Your Email'
        
        {...register('email',{
            required:'Email is required',
            pattern:{
                 value:
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message:'Please enter valid email'
            }
        })}
        />
        {
            errors.email&&(
                <p>{errors.email.message}</p>
            )
        }
            <label>Password</label>
            <input
            type='password'
        placeholder='Enter Your Password'
        {...register('password',{
            required:"Password is required",
            minLength:{
                value:6,
                message:"Password must be at least 6 characters"
            }
        })}
        />
         {
            errors.password &&(
                <p>{errors.password.message}</p>
            )
        }
        <button type='submit'
        >SignUp</button>
        </form>
  )
}

export default Signup