import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [product, setProduct] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredProducts, setFilteredProducts] = useState([])


  const  handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  useEffect(() => {

    const productData = async () => {

      try {
        const productsList = await fetch('https://fakestoreapi.com/products')

        if (!productsList.ok) {
          throw new Error('Fetching data failed')
        }

        const cleanData = await productsList.json()

        setFilteredProducts(cleanData)
        setProduct(cleanData)

        console.log(cleanData)

      } catch (err) {
        console.log(err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    productData()
  }, [])

  if (loading) {
    return <p>Loading.....</p>
  }

  if (error) {
    return (
      <div>
        <p>Data could not be loaded...</p>
        <button onClick={() => window.location.reload()}>Refresh</button>
      </div>
    )
  }

  const filtered = product.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
)
// setFilteredProducts(filtered)


  const clearAll = () => {
    setSearchQuery("")
    setFilteredProducts(product)
  }

  console.log(handleSearchChange)
  console.log("this is a value:", searchQuery)
  
  return (
    <>
    <div className='heading'>
      <h1 className="headingName">Welcome To Dokotela Catologue</h1>
      <h2 className="headingSubName">Find Your Products</h2>
    </div>

    <div className='searchContainer'>
    <input className='searchInput' type='text' placeholder='Search products.....' value={searchQuery} onChange={handleSearchChange} />
    <button className='clearBtn' onClick={clearAll}>x</button>

    </div>

        {/* error displaying */}
        {loading === true && 
        loading
        }

        {error === true && error 
        
        }

      {/* container for data that will be displayed */}
      <div className='product-list'>

      {
        
       searchQuery.length === 0 ? (
         product.map((item) => (
        <div key={item.id} className='product-card'>
          <h3>{item.title}</h3>
          <img src={item.image} alt={item.title} />
          <p>{item.description}</p>
          <p>Price: {item.price}</p>
        </div>
    ))
  ) : filtered.length > 0 ? (
    filtered.map((item) => (
      <div key={item.id} className='product-card'>
        <h3>{item.title}</h3>
        <img src={item.image} alt={item.title} />
        <p>{item.description}</p>
        <p>Price: {item.price}</p>
        </div>
        ))
      ) :
      // FINALLY OUTCOME
      (
      <p>Product not found</p>
      )
      }

      </div>
      
      </>
  )
}

export default App