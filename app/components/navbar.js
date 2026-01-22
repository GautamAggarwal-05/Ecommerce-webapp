import Link from 'next/link';

export default function Navbar(){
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
                    </ul>
                </div>
            </div>
        </nav>
    );
}