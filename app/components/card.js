"use client";
import { usePathname } from "next/navigation";
import { removeformData } from "../action/formaction";

export default function Card({ title, category, imageUrl , id, price, description}) {
    const pathname = usePathname();
    const adminProductPage = pathname === "/admin/products";
    console.log(id);
    return (
        <div className='group cursor-pointer'>
            <div className='relative bg-gray-100 aspect-square overflow-hidden rounded-lg mb-4 flex items-center justify-center'>
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className='w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300'
                />
            </div>
            <div className="flex justify-between">
                <div className='space-y-2'>
                    <h3 className='text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition'>
                        {title}
                    </h3>
                    <p className='text-xs font-bold text-gray-500 uppercase tracking-widest'>
                        {category}
                    </p>
                </div>

                {adminProductPage && (
                    <form action={removeformData}>
                        <input type="hidden" name="id" value={id} />
                        <button
                        type="submit"
                        className="mt-4 mr-2 bg-black text-white px-2 py-2 rounded-lg hover:bg-gray-800"
                        >
                        Remove
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
