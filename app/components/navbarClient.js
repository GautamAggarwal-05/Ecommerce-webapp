"use client";
import Link from 'next/link';
import { TiShoppingCart } from "react-icons/ti";
import { useCart } from '../context/cartcontext';

export default function NavbarClient({session}) {
    const {cartItems} = useCart();
    return (
        <nav className='sticky top-0 z-50 bg-white border-b border-gray-200'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='flex justify-between items-center py-5'>
                    <Link href="/" className='text-2xl font-bold text-gray-900'>
                        ShopHub
                    </Link>
                    <ul className='flex gap-8'>
                        {session?.user ? (
                        <Link href="/cart" className='flex justify-between items-center'>
                        <TiShoppingCart className='text-2xl text-gray-700 hover:text-gray-900 transition duration-200 cursor-pointer' />
                        {cartItems.length > 0 && (
                            <span className=" bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 text-center flex items-center justify-center ">
                               {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                            </span>
                        )}
                        </Link>) : null}

                        <li><Link href="/" className='text-gray-700 font-medium hover:text-gray-900 transition'>Home</Link></li>
                        <li><Link href="/products" className='text-gray-700 font-medium hover:text-gray-900 transition'>Products</Link></li>
                        <li>{session?.user?.image ? (<div className='flex items-center gap-4'>
                            <Link href="/api/auth/signout"><img src={session.user.image} alt="User" className="w-6 h-6 rounded-full mr-2 block object-cover" /></Link> 
                            <Link href="/admin/add-products" className='text-gray-700 font-medium hover:text-gray-900 transition'>admin</Link> 
                        </div>)
                         :(<Link href="/api/auth/signin" className='text-gray-700 font-medium hover:text-gray-900 transition'>Sign-in</Link>)}
                        </li>
                    </ul>
                </div> 
            </div>
        </nav>
    );
}