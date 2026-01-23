import Link from 'next/link';
import ProductCards from './productCard';
import SearchBar from '../components/searchBar';
import { getformData } from '../action/formaction';
import { getCategories } from '../action/getCategories';
export default async function  Page({searchParams}) {

    const params = await searchParams;
    const searchQuery = params?.search?.toLowerCase() || '';
    const categoryQuery = params?.category || [];
    const allCategories = await getCategories();

    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    const storeData = await getformData();
    console.log("Store data:", storeData);
    console.log("API data:", data);
    data.push(...storeData);

    const selectedCategories = Array.isArray(categoryQuery)
  ? categoryQuery.map(c => c.toLowerCase())
  : [categoryQuery.toLowerCase()];

    const filteredData = data.filter(item => {
    const matchedSearch =
    item.title.toLowerCase().includes(searchQuery) ||
    item.category.toLowerCase().includes(searchQuery);

  const matchedCategory =
    selectedCategories.length === 0 ||
    selectedCategories.includes(item.category.toLowerCase());

  return matchedSearch && matchedCategory;
});

    console.log(data);
    return (
        <>
            <div className='max-w-7xl mx-auto px-6 lg:px-8 py-12 mt-4'>
 
                <div className='mb-12'>
                    <h1 className='text-5xl font-bold text-gray-900 mb-4 text-center'>All Products</h1>
                    <p className='text-lg text-gray-600 ml-5'>Browse our exclusive collection of premium items</p>
                </div>

                <SearchBar defaultValue={searchQuery} defaultCategory={categoryQuery} allCategories={allCategories}/>
                <ProductCards data={filteredData}/>
            </div>
        </>
    )
}



