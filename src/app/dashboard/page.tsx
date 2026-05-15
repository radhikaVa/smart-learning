import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'


const Dashboard = async() => {
  const session = await auth.api.getSession({
        headers: await headers()
    })
    if(!session) {
      // return<div>Not authenticated..!</div>
         redirect("/auth/signin")
    }
  return (
    <>
    <div>Welcome {session.user.name}</div>
    <div className="

bg-white
dark:bg-black
text-black
dark:text-white
">
  Theme Testing
</div>
</>
  )
}

export default Dashboard