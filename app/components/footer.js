export default function Footer() {
    return (
        <footer className='bg-black text-gray-300 py-16'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>
                {/* Main Footer Content */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-12 mb-12'>
                    <div>
                        <h3 className='text-white font-bold mb-4 text-lg'>LuxeShop</h3>
                        <p className='text-sm leading-relaxed'>Your destination for premium, luxury handbags and exclusive fashion collections.</p>
                    </div>
                    <div>
                        <h4 className='text-white font-semibold mb-4 text-sm'>Company</h4>
                        <ul className='text-sm space-y-3'>
                            <li><a href="#" className='hover:text-white transition'>About Us</a></li>
                            <li><a href="#" className='hover:text-white transition'>Blog</a></li>
                            <li><a href="#" className='hover:text-white transition'>Careers</a></li>
                            <li><a href="#" className='hover:text-white transition'>Locations</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className='text-white font-semibold mb-4 text-sm'>Customer Care</h4>
                        <ul className='text-sm space-y-3'>
                            <li><a href="#" className='hover:text-white transition'>Help & FAQ</a></li>
                            <li><a href="#" className='hover:text-white transition'>Shipping Info</a></li>
                            <li><a href="#" className='hover:text-white transition'>Returns</a></li>
                            <li><a href="#" className='hover:text-white transition'>Contact Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className='text-white font-semibold mb-4 text-sm'>Follow Us</h4>
                        <ul className='text-sm space-y-3'>
                            <li><a href="#" className='hover:text-white transition'>Facebook</a></li>
                            <li><a href="#" className='hover:text-white transition'>Instagram</a></li>
                            <li><a href="#" className='hover:text-white transition'>Twitter</a></li>
                            <li><a href="#" className='hover:text-white transition'>Pinterest</a></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className='border-t border-gray-800 pt-8'>
                    <p className='text-center text-sm'>© 2024 LuxeShop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}