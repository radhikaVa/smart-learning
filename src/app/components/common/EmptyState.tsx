import Link from 'next/link'
import React from 'react'
type EmptyStateProps={
    title: string,
    description: string,
    buttonText: string,
    href: string
}
const EmptyState = ({title,description,buttonText,href}:EmptyStateProps) => {
  return (
    <div className='flex flex-col items-center justify-center p-10 text-center gap-4'>
         <h2 className='text-2xl font-semibold'>
        {title}
      </h2>
         <p className='text-gray-500 max-w-md'>
        {description}
      </p>
               <Link
        href={href}
        className='bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600'
      >
        {buttonText}
      </Link>
    </div>
  )
}

export default EmptyState