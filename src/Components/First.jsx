import React from 'react'
import  '../index.css'

import { useState ,useEffect} from 'react'


const First = () => {

    const[product,setProduct]=useState([])


    function fetching_data(){
        fetch('https://fakestoreapi.com/products?utm_source=chatgpt.com')
        .then((resp)=>resp.json())
        .then((data)=>{setProduct(data);console.log(data)})

        .catch((error)=>console.log(error))
    
    }

    useEffect(()=>{
        fetching_data()
    },[])


  return (
    <div>
        <div className='container'>
        {
            product.map((item)=>(
                <div>

                    <div className='card'>

                    <div className='img'>
                    <img src={item.image} width='200px' />
                    </div>

                    <h3>PRODUCT : {item.title}</h3>
                    <h4>DESCRIPTION : {item.description}</h4>
                    <h3>PRICE : {item.price}</h3>
                    <h3>RATING : {item.rating.rate}</h3>
                    </div>

                </div>
                    
            ))
        }
        </div>
       
    

    </div>
  )
}

export default First