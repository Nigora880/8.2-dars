import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ProductType } from "../@types/ProductType"

const initialState = {
    likeList:[]
}

export const likeSlice = createSlice({
    name:"likeList",
    initialState,
    reducers:{
        collectLikeList:(state, action: PayloadAction<ProductType>) => {
            const isBor = state.likeList.some(item => item.id == action.payload.id)
            if(isBor){
                const deleteIndex = state.likeList.findIndex(item => item.id == action.payload.id)
                state.likeList.splice(deleteIndex, 1)
            }
            else{
                state.likeList.push(action.payload)
            }
                    
        }
    }
})

export const {collectLikeList} = likeSlice.actions 