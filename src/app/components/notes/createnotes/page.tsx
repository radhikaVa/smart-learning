'use client'
import { useForm } from 'react-hook-form'

type NoteProps={
    title: string,
    notes: string
}

const CreateNotes = () => {
    const {
        register,
        handleSubmit,
        formState:{errors}
    }=useForm<NoteProps>({mode:'onBlur'})
    const onSubmit=((data:NoteProps)=>console.log(data))
  return (
    <>
     <div className="flex items-center 
     justify-center h-screen ">
<form onSubmit={handleSubmit(onSubmit)}
 className="flex flex-col gap-4 bg-zinc-800 p-4
     mx-auto items-center  text-white"
>
    <div className='flex gap-4 items-center'>
 <label>Concept</label>
<input
className="border border-gray-400 rounded-md p-2 w-full"
type='text'
placeholder='Enter Concept Title'
{...register('title',{
    required:'Title is required'
    
})}
/>
    </div>
   
{errors.title&&(
    <p>Title is required</p>
)}
<div className='flex gap-6 items-center'>
 <label>Notes</label>
<textarea
className="border border-gray-400 rounded-md p-2 w-full"
placeholder='Please Enter Notes'
{...register('notes',{
    required:'notes is required'
    
})}
/>
</div>
{errors.notes&&(
    <p>Notes is required</p>
)}
<button type='submit'>Add Notes</button>
</form>
</div>
    </>
  )
}

export default CreateNotes