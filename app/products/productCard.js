import Link from "next/link";
import Card from "../components/card";

export default function ProductCards({data}) {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {data.map((items) =>{
                return (
                    <Link key={items.id} href={`/products/${items.id}`}>
                        <Card key={items.id} title={items.title} category={items.category} imageUrl={items.image} />
                    </Link>
                );
            })}
        </div>
    );
}