"use client";
import Link from "next/link";
import Card from "../components/card";
import { usePathname } from "next/navigation";
export default function ProductCards({data}) {
    const path = usePathname();
    const isAdminPage = path.startsWith('/admin/products');
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {data.map((items) =>
                !isAdminPage ? (
                <Link key={items.id} href={`/products/${items.id}`}>
                    <Card
                    key={items.id}
                    title={items.title}
                    category={items.category}
                    imageUrl={items.image}
                    id={items.id}
                    />
                </Link>
            ) : (
                <Card
                    key={items.id}
                    title={items.title}
                    category={items.category}
                    imageUrl={items.image}
                    price={items.price}
                    description={items.description}
                    id={items.id}
                />
        )
      )}
        </div>
    );
}