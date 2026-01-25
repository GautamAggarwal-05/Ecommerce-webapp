import Link from 'next/link';
import { auth } from './_lib/auth';

export default async function PageLayout() {
    const session = await auth();
    return (
        <div className='w-full'>
            <section className='relative w-full h-screen overflow-hidden'>
                <img 
                    src='https://images.unsplash.com/photo-1511556820780-d912e42b4980?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    alt='Hero Banner'
                    className='absolute inset-0 w-full h-full object-cover'
                />

                <div className='absolute inset-0 bg-black/40'></div>

                <div className='absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6'>
                    <h1 className='text-6xl md:text-7xl font-bold text-white mb-6'>Welcome {session?.user?.name}</h1>
                    <p className='text-2xl md:text-3xl text-gray-100 mb-8'>Get the Best Products at Amazing Prices</p>
                    <Link 
                        href="/products" 
                        className='bg-white text-gray-900 px-8 py-4 font-bold text-lg  hover:bg-gray-100 transition rounded-md'
                    >
                        Shop Now
                    </Link>
                </div>
            </section>
        </div>
    );
}