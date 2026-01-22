export default function Card({ title, category, imageUrl }) {
    return (
        <div className='group cursor-pointer'>
            <div className='relative bg-gray-100 aspect-square overflow-hidden rounded-lg mb-4 flex items-center justify-center'>
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className='w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300'
                />
            </div>
            <div className='space-y-2'>
                <h3 className='text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition'>
                    {title}
                </h3>
                <p className='text-xs font-bold text-gray-500 uppercase tracking-widest'>
                    {category}
                </p>
            </div>
        </div>
    );
}
