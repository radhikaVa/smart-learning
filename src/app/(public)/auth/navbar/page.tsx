'use client'
import LogOutButton from '@/app/logout/page'
import { CgProfile } from "react-icons/cg";
import { BsMoonStars } from "react-icons/bs";
import { PiSun } from "react-icons/pi";
import { DropdownMenu,DropdownMenuTrigger,DropdownMenuItem,DropdownMenuContent } from '@/components/ui/dropdown-menu'
import { authClient } from '@/lib/auth-client'
import Link from 'next/link'
import { useTheme } from 'next-themes';

const PublicNavbar = () => {
  const {theme,setTheme}=useTheme();
  
const {data:session}= authClient.useSession();
     return (
    <nav className='flex justify-between items-center bg-zinc-500 p-4 text-white'>


       <Link href='/'
    className='font-sans'
    >Smart Learning Platform</Link>

    {
      session?.user ?(
 <div className='flex gap-4'>
<button onClick={()=>setTheme('light')}>
    <PiSun />
</button>
<button onClick={()=>setTheme('dark')}>
    <BsMoonStars />
</button>
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <button>
<CgProfile 
        size={25}
        />
    </button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>
      <LogOutButton/>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

    </div>
      ):(
         <div className='flex gap-4'>
       <Link href={'/auth/signup'}>SignUp</Link>
              <Link href={'/auth/signin'}>SignIn</Link>
              </div>
      )
    }
   
    
    </nav>
  )
  
}

export default PublicNavbar