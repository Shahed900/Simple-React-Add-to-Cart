import 'react'
import { useState } from 'react';

const products = [
  { 
    id: 1, name: "Product A", price: 500,
  },
  { 
    id: 2, name: "Product B", price: 500,
  },
  { 
    id: 3, name: "Product C", price: 500,
  }
]

const App = () => {

  const [cart, setCart] = useState([])

  const addCart = (product) => {
      setCart((items) => [...items, product])
  }
  return (
    <div className="max-w-5xl  mx-auto px-4 py-24 ">
      <h1 className="font-bold text-2xl mb-4 ">Product Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {
          products.map((product) => (
            <div key={product.id} className="shadow-sm hover:shadow-md border border-gray-200 py-4 px-4 rounded">
              <h1 className="text-xl font-semibold mb-2 text-gray-800">{product.name}</h1>
              <p className="text-gray-500 mb-2">${product.price}</p>
              <button onClick={() => addCart(product)} className="bg-green-600 text-white px-3 py-2 rounded cursor-pointer">Add to Cart</button>
            </div>
          ))
        }
      </div>
      <h2 className="mt-4 font-bold text-xl">Cart</h2>

      {
        cart.length === 0 ? (<p className="text-gray-400"> Your Cart is empty</p>) : 
        <ul className="list-disc">
          {
            cart.map((item, index) => (
              <li className="text-gray-800" key={index}>{item.name} - ${item.price}</li>
            ))
          }
        </ul>
      }
      
    </div>
  )
}

export default App