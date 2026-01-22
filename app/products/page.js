import Link from 'next/link';
import ProductCards from './productCard';
export default async function  Page() {
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    console.log(data);
    return (
        <>
            <div className='max-w-7xl mx-auto px-6 lg:px-8 py-12 mt-4'>
                {/* Header */}
                <div className='mb-12'>
                    <h1 className='text-5xl font-bold text-gray-900 mb-4 text-center'>All Products</h1>
                    <p className='text-lg text-gray-600 ml-5'>Browse our exclusive collection of premium items</p>
                </div>

                {/* Filters and Sorting */}
                <div className='mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-gray-50 p-6 rounded-lg'>
                    <div className='flex gap-4 flex-wrap'>
                        <button className='px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-white transition'>
                            Categories ▼
                        </button>
                        <button className='px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-white transition'>
                            Price ▼
                        </button>
                        <button className='px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-white transition'>
                            Rating ▼
                        </button>
                    </div>
                    <div className='flex gap-2'>
                        <button className='p-2 border border-gray-300 rounded hover:bg-white transition'>
                            <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                                <path d='M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z'/>
                            </svg>
                        </button>
                        <button className='p-2 border border-gray-300 rounded bg-gray-900 text-white hover:bg-gray-800 transition'>
                            <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                                <path d='M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM13 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2h-2zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM13 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2z'/>
                            </svg>
                        </button>
                    </div>
                </div>

                <ProductCards data={data}/>
            </div>
        </>
    )
}