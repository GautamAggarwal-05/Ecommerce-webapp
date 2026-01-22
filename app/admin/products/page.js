// "use client";
import Link from 'next/link';
import ProductCards from '../../products/productCard';
import { getformData } from '../../action/formaction';
import store from '../../../src/store';
export default async function Page() {
    // const res = await fetch('https://fakestoreapi.com/products');
    // const data = await res.json();
    const data = await getformData();
    console.log(data);
    return (
        <>
            <div className='max-w-7xl mx-auto px-6 lg:px-8 py-12 mt-4'>
                <div className='mb-12'>
                    <h1 className='text-5xl font-bold text-gray-900 mb-4 text-center'>All Products</h1>
                    <p className='text-lg text-gray-600 ml-5'>Browse our exclusive collection of premium items</p>
                </div>
                <ProductCards data={data} />
            </div>
        </>
    );
}