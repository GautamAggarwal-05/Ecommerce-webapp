import Link from 'next/link';
import { auth } from '../_lib/auth';

export default async function Navbar(){
    const session  = await auth();
    console.log("Navbar session:", session);
    return (
        <nav className='sticky top-0 z-50 bg-white border-b border-gray-200'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='flex justify-between items-center py-5'>
                    <Link href="/" className='text-2xl font-bold text-gray-900'>
                        ShopHub
                    </Link>
                    <ul className='flex gap-8'>
                        <li><Link href="/" className='text-gray-700 font-medium hover:text-gray-900 transition'>Home</Link></li>
                        <li><Link href="/products" className='text-gray-700 font-medium hover:text-gray-900 transition'>Products</Link></li>
                        <li>{session?.user?.image ? (<Link href="/admin/add-products" className='text-gray-700 font-medium hover:text-gray-900 transition flex items-center'>
                            <img src={session.user.image} alt="User Image" className="w-6 h-6 rounded-full mr-2 block object-cover" />
                            <p>admin</p> 
                        </Link>)
                         :(<Link href="/api/auth/signin" className='text-gray-700 font-medium hover:text-gray-900 transition'>Sign-in</Link>)}</li>
                    </ul>
                </div> 
            </div>
        </nav>
    );
}