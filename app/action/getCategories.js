import { getformData } from "./formaction";


export async function getCategories() {
  const apiRes = await fetch("https://fakestoreapi.com/products");
  const apiProducts = await apiRes.json();
  const storeProducts = await getformData(); 
  const allProducts = [...apiProducts, ...storeProducts];
  
  const categories = Array.from(
    new Set(allProducts.map(p => p.category))
  );

  return categories;
}
