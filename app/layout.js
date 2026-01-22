import Footer from "./components/footer";
import Header from "./components/header";
import Navbar from "./components/navbar";
import "./globals.css";

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className=' flex flex-col min-h-screen min-w-screen'>
                <Navbar />
                <Header /> 
                <main className='flex-grow'>{children}</main>
                <Footer />
            </body>
        </html>
    )
}