import { auth } from "../../_lib/auth";
import { getformData } from "../../action/formaction";
import ProductClient from "./productClient";
import { notFound } from "next/navigation";

export default async function ProductDetail({ params }) {
    const param = await params;
    const productId = Number(param.id);
    const session = await auth();

    if (Number.isNaN(productId)) {
        notFound();
    }

    let product = null;
    const storeData = await getformData();
    console.log("inside product/id:",storeData);
    product = storeData.find(item => item.id === productId);
    console.log("Product found in local store:", product);
    if (!product) {
        const res = await fetch(
            `https://fakestoreapi.com/products/${productId}`,
            { cache: "no-store" }
        );

        if (res.ok) {
            product = await res.json();
        }
    }

    if (!product) {
        notFound(); 
    }

    return <ProductClient product={product} session={session} />;
}
