import { useState, useEffect } from 'react'
import heroImage from '@/assets/hero-image.jpg'
import { Link } from 'react-router-dom' 
import CategoryCard from '../components/ui/CategoryCard'
import ProductCard from '../components/ui/ProductCard'
import axios from 'axios'

const HomePage = () => {
  const [categories , setCategories] = useState([]); 
  const [popularProducts, setPopularProducts] = useState([]);

    useEffect(() => {
        // Category Data
        const getCategory = async () => {
          try {
            const res = await axios.get(`http://localhost/novacart/api/categories.php`); 
            setCategories(res.data)
          }catch(err) {
            console.error(`erorr : ${err}`);
          }  
        }

        const getPopularProduct = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/popular-product.php`); 
                setPopularProducts(res.data); 
            }catch(err) {
                console.error(`erorr : ${err}`);
            }
        }

        getCategory(); 
        getPopularProduct(); 
    },[]) 

    return (
    <>
    {/* Hero Section */}
    <section className="bg-secondary py-10 px-6 lg:py-20 lg:px-0">
        {/* Hero */}
        <div className="w-[90%] max-w-7xl mx-auto grid gap-7 lg:grid-cols-2 lg:justify-items-center">
            {/* Hero Image */}
            <div className='lg:order-1'>
                <img src={heroImage} alt="Hero Image" className='animate__animated animate__fadeInUp' />
            </div>

            <div className='lg:flex-1'>
                {/* Text */}
                <div className="animate__animated animate__fadeInUp text-center mb-6 lg:text-left">
                    <h1 className="font-bold text-3xl mb-5 duration-200 transition-all lg:text-5xl lg:max-w-xl lg:leading-15 lg:uppercase">Koleksi Terkurasi untuk Gaya Hidup Modern.</h1>
                    <p className="text-slate-500 max-w-lg">Temukan produk premium pilihan yang dirancang untuk melengkapi gaya Anda sehari-hari.</p>
                </div>

                {/* Buttons */}
                <div className='flex flex-col gap-5 lg:flex-row'>
                    <Link to='/produk' className="animate__animated animate__fadeInUp bg-primary-hover text-white font-medium flex items-center justify-center text-center gap-3.5 px-5 py-2.5 rounded-2xl duration-200 transition-all hover:bg-primary-hover/90">
                        Jelajahi Koleksi
                        <i className="bi bi-arrow-right"></i>
                    </Link>
                    <Link to='/produk' className='animate__animated animate__fadeInUp bg-white font-medium  flex items-center justify-center text-center px-5 py-2.5 border border-slate-500/15 rounded-2xl duration-200 transition-all hover:bg-primary-hover/15 hover:text-primary-hover lg:px-7'>Lihat Semua</Link>
                </div>
            </div>
        </div>
    </section>

    {/* Products Section */}
    <section>
        <div className='w-[90%] max-w-7xl mx-auto py-10 px-6 space-y-15 lg:py-20 lg:px-0'>
            {/* Category Card */}
            <div>
                {/* Header */}
                <div className='animate__animated animate__fadeInUp mb-7'>
                    <h1 className='font-semibold text-xl mb-0.5 duration-200 transition-all lg:text-2xl'>Kategori</h1>
                    <p className='text-slate-500'>Telusuri berdasarkan kategori</p>
                </div>

                {/* Card Container */}
                <div className='animate__animated animate__fadeInUp grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-6'>
                    {categories.map(category => (
                        <CategoryCard  
                            key={category.id_category}
                            name={category.name}
                            total={category.total_product}
                        />
                    ))}
                </div> 
            </div>

            {/* Product Card */}
            <div>
                {/* Header */}
                <div className='animate__animated animate__fadeInUp mb-7'>
                    <h1 className='font-semibold text-xl mb-0.5 duration-200 transition-all lg:text-2xl'>Produk Unggulan</h1>
                    <div className='flex items-center justify-between'>
                        <p className='text-slate-500'>Pilihan terbaik untuk Anda</p>
                        <Link to="/produk" className='text-primary-hover text-sm duration-200 transition-all hover:underline'>Lihat Semua →</Link>
                    </div>
                </div>

                {/* Card Container */}
                <div className='grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4'>
                    {popularProducts.map(product => (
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
        </div>
    </section>
    </>
  )
}

export default HomePage