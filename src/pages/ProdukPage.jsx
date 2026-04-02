import { useState, useEffect } from "react"
import axios from "axios";
import CategoryBtn from "../components/ui/CategoryBtn";
import ProductCard from "../components/ui/ProductCard";

const ProdukPage = () => {
  const [categories, setCategories] = useState([]);
  const [activeCategories, setActiveCategories] = useState(null); 
  const [products, setProducts] = useState([]); 

  useEffect(() => {
    const getCategory = async () => {
      try {
        const res = await axios.get(`http://localhost/novacart/api/categories.php`); 
        setCategories(res.data); 
      }catch(err) {
        console.error(`erorr ${err}`)
      }
    }
    
    getCategory(); 
  },[]);

  useEffect(() => {
    const url = activeCategories ? 
    `http://localhost/novacart/api/products.php?id_category=${activeCategories}` : 
    `http://localhost/novacart/api/products.php`

    const getProduct = async () => {
      const res = await axios.get(url); 
      setProducts(res.data)
    }

    getProduct();
  },[activeCategories]);

  return (
    <>
      <section>
        <div className="w-[90%] max-w-7xl mx-auto py-10 lg:py-20"> 
          {/* Header */}
          <header className="mb-7">
            <h1 className="font-semibold text-3xl mb-0.5">Produk Kami</h1>
            <p className="text-slate-500 text-sm">{products.length} ditemukan</p>
          </header>

          {/* Category Button */}
          <div className="flex items-center gap-5 mb-10 flex-wrap">
            {/* All Button */}
            <CategoryBtn 
              name="Semua"
              isActive={activeCategories === null}
              onClick={() => setActiveCategories(null)} 
            /> 

            {categories.map(category => (
              <CategoryBtn 
                key={category.id_category}
                name={category.name}
                isActive={activeCategories === category.id_category} 
                onClick={() => setActiveCategories(category.id_category)}
              /> 
            ))}
          </div>

          {/* Card Container */} 
          <div className="grid gap-5 grid-cols-2 md:grid-cols-3 lg:gap-y-15 lg:grid-cols-4">
            {products.map(product => (
              <ProductCard  
                key={product.id_product}
                id={product.id_product}
                name={product.name}
                image={product.image}
                price={product.price}
                rating={product.rating}
                category={product.category_name}
              />
            ))}
          </div>
        </div>
      </section>
    </> 
  )
}

export default ProdukPage