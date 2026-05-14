import React from 'react'
import { FieldError, FieldValues, Path, useForm, UseFormRegister } from 'react-hook-form'

type FormInputProps<T extends FieldValues>={
    type: string;
    name: Path<T>;
    placeholder: string;
    register: UseFormRegister<T>;
    error?: FieldError
}


const AuthInput =<T extends FieldValues> ({type,name,placeholder,register,error}:FormInputProps<T>) => {
 
  return (
    <div>
        {/* <label>{label}</label> */}
        <input
         className="border border-gray-400 rounded-md p-2"
        type={type}
        placeholder={placeholder}
        {...register(name,{
            required:`${name} is required`,

        })}
        />
        {
            error&&(
                <p className='text-red pt-4'>{error.message}</p>
            )
        }
    </div>
  )
}

export default AuthInput