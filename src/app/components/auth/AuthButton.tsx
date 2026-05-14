import React from 'react'

type AuthButtonProps = {
  loading: boolean;
  text: string
};

const AuthButton = ({loading,text}:AuthButtonProps) => {
  return (
   <button 
      type="submit"
      disabled={loading}
      className="bg-green-500 hover:bg-violet-600 focus:outline-2 p-2 cursor-pointer
      focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 rounded-lg">
   {loading ? "Loading..." : text}
     </button>
  )
}

export default AuthButton