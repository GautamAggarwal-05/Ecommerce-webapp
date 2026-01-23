import Footer from "./components/footer";
import Header from "./components/header";
import Navbar from "./components/navbar";
import { CartProvider } from "./context/cartcontext";
import "./globals.css";

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className=' flex flex-col min-h-screen min-w-screen'>
                <CartProvider>
                <Navbar />
                <Header /> 
                <main className='flex-grow'>{children}</main>
                <Footer />
                </CartProvider>
            </body>
        </html>
    )
}