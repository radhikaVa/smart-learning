'use client'
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import React from 'react'

const LogOutButton = () => {
  const router=useRouter();
    async function handleLogOut(e: React.MouseEvent<HTMLButtonElement>){
        e.preventDefault();
        await authClient.signOut({
  fetchOptions: {
    onSuccess: () => {
      router.refresh();
      router.push('/auth/signin') // redirect to login page
      
    },
  },
});
    }
  return (
    <button
    onClick={handleLogOut}
    >LogOut</button>
  )
}

export default LogOutButton