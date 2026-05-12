/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import { useParams } from 'react-router-dom';
import { categories } from '../assets/assets';
import ProductCard from '../Components/ProductCard';
import { AppContext } from '../Context/AppContext';


const ProductCategory = () => {
  const{products,navigate}=useContext(AppContext);
  const{category}=useParams();
  const searchCategory=categories.find((item)=>item.path.toLowerCase()===category.toLowerCase());
  const filteredProducts=products.filter((product)=>product.category.toLocaleLowerCase()===category)
  console.log("category page")
  console.log(searchCategory)
  return (
    <div className='mt-16'>
      {
        searchCategory&&(
          <div className='flex flex-col items-end w-max'>
            <h1 className='text-3xl md:4xl font-medium'>{searchCategory.text.toLocaleLowerCase()}</h1>
          </div>
        )
      }
      {
        filteredProducts.length>0?(<div>
          <div className=' my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols gap-4 items-center justify-center'>
            {
              filteredProducts.map((product,index)=>(
                <ProductCard key={index} product={product}/>
              ))
            }
          </div>
        </div>):(<div>
          <h1 className='text-3xl md:text-4xl font-medium'>No Products Found</h1>
        </div>)
      }
    </div>
  )
}

export default ProductCategory