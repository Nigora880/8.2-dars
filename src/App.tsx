import axios from "axios"
import { useEffect, useState } from "react"
import type { ProductType } from "./@types/ProductType"
import ProductCard from "./components/ProductCard"
import { useSelector } from "react-redux"
import { Modal } from "antd"

const App = () => {
  const [likeModal, setLikeModal] = useState<boolean>(false)
  
  const likes = useSelector((state:{likeList:ProductType[]}) => state.likeList)
  const [products, setProducts] =  useState<ProductType[]>([])

  useEffect(() => {
    axios.get("https://api.escuelajs.co/api/v1/products").then(res => {
      setProducts(res.data);
    })
  },[])
  
  return (
    <>
      <div className="p-5 justify-between items-center">
        <h1 className="font-bold text-[25px]">Products1</h1>
        <div className="">
          <button className="p-2 rounded-2xl bg-red-500 text-white">like ({likes.length})</button>
          <button className="p-2 rounded-2xl bg-red-500 text-white">saved(0)</button>
        </div>
      </div>
       <div className="p-5 flex items-center flex-wrap justify-between gap-5">
      {products.map(item => <ProductCard key={item.id} item={item} />)}
    </div>
       <Modal className="!w-[700px]" open={likeModal} onCancel={() => setLikeModal(false)} title="likelar royxati">
        <div className="flex w-full justify-between gap-1 bg-white flex-wrap">
       {likes.map(item => <ProductCard key={item.id} item={item}/>)}
       </div>
       </Modal>
        
    </>
   
  )
}

export default App