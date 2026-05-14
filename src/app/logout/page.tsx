'use client'
import { authClient } from '@/lib/auth-client';
import { redirect } from 'next/navigation';
import React from 'react'

const LogOutButton = () => {
    async function handleLogOut(e: React.MouseEvent<HTMLButtonElement>){
        e.preventDefault();
        await authClient.signOut({
  fetchOptions: {
    onSuccess: () => {
      redirect('/auth/signin') // redirect to login page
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