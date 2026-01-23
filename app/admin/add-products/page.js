"use client";

import { useState } from 'react';
import { setformData } from '../../action/formaction';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';

export default function AddProductsPage (){
    const [message, setMessage] = useState('');

    const handleSubmit = async (formData) => {
        const result = await setformData(null, formData);
        if (result.success) {
            console.log('Product added successfully!');
            setMessage('Product added successfully!');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <form action={handleSubmit}>
            <div className='px-4 py-4'>
            <h1 className="text-4xl font-bold mb-8 text-center">Add New Product</h1>
            <input type="text" placeholder="Title" name='title'  className="border border-gray-300 rounded px-4 py-2 mb-4 w-full" required></input>
            <textarea placeholder="Description" name='description' className="border border-gray-300 rounded px-4 py-2 mb-4 w-full" required></textarea>
            <input type="number" placeholder="Price" name='price' className="border border-gray-300 rounded px-4 py-2 mb-4 w-full" required></input>
            <input type="text" placeholder="Category" name='category' className="border border-gray-300 rounded px-4 py-2 mb-4 w-full" required></input>
            <input type="url" placeholder="Image URL" name='image' className="border border-gray-300 rounded px-4 py-2 mb-4 w-full" required></input>
            <div className="flex justify-between">
            <input type="submit" value="Add Product" className="bg-gray-900 text-white font-medium py-2 px-4 rounded hover:bg-gray-800 transition cursor-pointer"></input>
            <Link href="/admin/products"><button type='button' className="bg-gray-900 text-white font-medium py-2 px-4 rounded hover:bg-gray-800 transition cursor-pointer">Show Products</button></Link>
            </div>
            <Button/>
            {message &&  <div className="mt-4 h-12 flex items-center justify-center rounded-md bg-green-100 text-green-700 font-medium">{message}</div>}
            </div>
        </form>
    );
}

function Button(){
    const x = useFormStatus();
    return (
        <div>
            {x.pending && <p className='text-blue-600 mt-4'>Submitting...</p>}
        </div>
    );
}


