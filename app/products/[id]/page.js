export default async function ProductDetail({ params}){
    const res = await params;
    const productId = res.id;

    const data = await fetch(`https://fakestoreapi.com/products/${productId}`);
    const product = await data.json();
    
    return (
        <div className='min-h-screen bg-white py-12 flex justify-center'>
            <div className='max-w-7xl mx-auto px-6 h-fit lg:px-8 mt-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-16'>
                    {/* Product Image */}
                    <div className='flex items-center justify-center bg-gray-50 rounded-lg p-12'>
                        <img 
                            src={product.image} 
                            alt={product.title} 
                            className='max-w-sm max-h-96 object-contain'
                        />
                    </div>

                    {/* Product Details */}
                    <div className='flex flex-col justify-start'>
                        <p className='text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4'>
                            {product.category}
                        </p>
                        <h1 className='text-4xl font-bold text-gray-900 mb-6 leading-tight'>
                            {product.title}
                        </h1>
                        
                        <p className='text-3xl font-bold text-gray-900 mb-8'>
                            ${product.price}
                        </p>

                        <div className='mb-8 pb-8 border-b border-gray-200'>
                            <p className='text-gray-700 leading-relaxed text-base'>
                                {product.description}
                            </p>
                        </div>

                        {/* Rating */}
                        <div className='mb-8 flex items-center gap-4'>
                            <div className='flex gap-1'>
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className='text-yellow-400'>★</span>
                                ))}
                            </div>
                            <span className='text-sm text-gray-600'>(128 reviews)</span>
                        </div>

                        {/* Actions */}
                        <div className='flex gap-4'>
                            <button className='flex-1 bg-gray-900 text-white font-medium py-4 rounded hover:bg-gray-800 transition'>
                                Add to Cart
                            </button>
                            <button className='flex-1 border-2 border-gray-900 text-gray-900 font-medium py-4 rounded hover:bg-gray-50 transition'>
                                Wishlist
                            </button>
                        </div>

                        {/* Additional Info */}
                        <div className='mt-12 pt-12 border-t border-gray-200'>
                            <div className='grid grid-cols-2 gap-8'>
                                <div>
                                    <p className='text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2'>
                                        Shipping
                                    </p>
                                    <p className='text-gray-900'>Free delivery on orders over $50</p>
                                </div>
                                <div>
                                    <p className='text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2'>
                                        Returns
                                    </p>
                                    <p className='text-gray-900'>30-day return policy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}