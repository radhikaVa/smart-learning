'use client'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar'
import { authClient } from '@/lib/auth-client'
import { BookOpen, Home, LogOut, Settings, User } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Items=[
    {
       title: "Dashboard",
       url:'/dashboard',
       icon:Home
    },{
title:"Courses",
url:"/courses",
icon:BookOpen
    },{
title:"My Learning",
url:"/learning",
icon:BookOpen
    },{
// Assignments
// Certificates
title:"Profile",
url:'/profile',
icon:User
    },{
title:"Settings",
url:'/settings',
icon:Settings
    },{
title:"Logout",
url:'/logout',
icon:LogOut
    }
]

const AppSidebar = () => {
    const {data:session}=authClient.useSession()
  return (
   <Sidebar collapsible="icon">
    {/* <SidebarHeader className='bg-zinc-500 text-white'>
        <h1 className='text-xl px-2  font-bold'>Smart Learning</h1>
    </SidebarHeader> */}
    <SidebarContent className='bg-zinc-500 text-white'>
        <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {
                        Items.map((item)=>(
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton asChild>
                                     <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))
                    }
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    </SidebarContent>
    <SidebarFooter className='bg-zinc-500 text-white'>
        {/* <p className="text-sm text-muted-foreground px-2"> */}
        <p>
      {session?.user.name}
        </p>
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar