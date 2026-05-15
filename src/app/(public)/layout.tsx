
import PublicNavbar from "./auth/navbar/page";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return( <>
  <PublicNavbar/>
    <main>
{children}
    </main>
    
    </>)
}