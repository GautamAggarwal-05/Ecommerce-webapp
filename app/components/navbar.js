
import { auth } from '../_lib/auth';
import NavbarClient from './navbarClient';
export default async function Navbar(){
    const session  = await auth();
    console.log("Navbar session:", session);
    return (
        <NavbarClient session={session} />
    );
}