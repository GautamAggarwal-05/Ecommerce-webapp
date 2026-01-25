"use client";
import Link from 'next/link';
import { TiShoppingCart } from "react-icons/ti";
import { useCart } from '../context/cartcontext';
import { signOutAction } from '../action/authAction';

export default function NavbarClient({session}) {
    const {cartItems} = useCart();
    return (
        <nav className='sticky top-0 z-50 bg-white border-b border-gray-200'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='flex justify-between items-center py-5'>
                    <Link href="/" className='text-2xl font-bold text-gray-900'>
                        ShopHub
                    </Link>
                    <ul className="flex items-center gap-8">
                        {session?.user && (
                            <Link href="/cart" className="relative">
                            <TiShoppingCart className="text-2xl text-gray-700 hover:text-gray-900 transition" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                                </span>
                            )}
                            </Link>
                        )}

                        <li>
                            <Link href="/" className="text-gray-700 font-medium hover:text-gray-900 transition">
                            <span className='text-gray-700 hover:text-gray-900' >Home</span> 
                            </Link>
                        </li>

                        <li>
                            <Link href="/products" className="text-gray-700 font-medium hover:text-gray-900 transition">
                                <span className='text-gray-700 hover:text-gray-900' >Products</span> 
                            </Link>
                        </li>

                        {/* Auth Section */}
                        <li>
                            {session?.user ? (
                            <div className="flex items-center gap-4">
                                {/* Admin badge */}
                                <Link
                                href="/admin/add-products"
                                className="px-3 py-1 text-sm rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                                >
                                Admin
                                </Link>

                                {/* User avatar */}
                                <img
                                src={session.user.image}
                                alt="User"
                                className="w-7 h-7 rounded-full "
                                />

                                {/* Sign out button */}
                                <form action={signOutAction}>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium rounded-lg border text-white bg-gray-900 hover:bg-gray-700 hover:text-white transition"
                                >
                                    Sign Out
                                </button>
                                </form>
                            </div>
                            ) : (
                            <Link
                                href="/api/auth/signin"
                                className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-900 hover:bg-gray-700 transition"
                            >
                               <span className='text-white'>Sign In</span> 
                            </Link>
                            )}
                        </li>
                    </ul>

                </div> 
            </div>
        </nav>
    );
}