import type { FC } from "react"
import type { ProductType } from "../@types/ProductType"
import { useDispatch } from "react-redux"
import { collectLikeList } from "../store/likeSlice"

const ProductCard:FC<{item:ProductType}> = ({item}) => {
  const dispatch = useDispatch()

  return (
    <div className="w-[300px] p-3 rounded-2xl bg-slate-300">
        <img className="mb-[20px]" src={item.images[0]} alt="product img" width={300} height={200} />
        <div className="p-3">
            <h2 className="text-[22px] mb-2 font-bold line-clamp-1">{item.title}</h2>
            <p className="mb-2 line-clamp-2">{item.description}</p>
            <p> <span className="font-bold">Price:</span> <span className="text-red-400 font-bold">{item.price}$</span></p>
            <p className="font-semibold text-[20px] mb-5">{item.creationAt.split("T")[0]} 🪽 {item.creationAt.split("T")[1].split(".")[0]}</p>
            <div className="flex items-center justify-between">
                <button onClick={() => dispatch(collectLikeList(item))} className="w-[40%] p-2 border-[2px] border-slate-400 rounded-2xl cursor-pointer">liked</button>
                <button className="w-[40%] p-2 border-[2px] border-slate-400 rounded-2xl cursor-pointer">saved</button>
            </div>
        </div>
    </div>
  )
}

export default ProductCard