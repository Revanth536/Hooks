import {useEffect, useState } from "react";
import axios from "axios"

const Data = () => {
    const [data, setData] = useState([])
    const [loading, setloading] = useState(true)
    useEffect(() => {
        const fetch = async() => {
            try{
                const res = await axios.get("https://fakestoreapi.com/products")
                console.log(res.data);
                setData(res.data);
                setloading(false)
            }
            catch(error){
                console.log("Error Occur :",error);
                setloading(false)
            }
        }
        fetch()
    }, [])

    if(loading) return <p>Loading......</p>
    return (
        <div>
            <h3>Products list</h3>
           {/* <ul>
                {/* This is the fixed part, using parentheses for implicit return! 
                {data.map((post) => (
                    <li key={post.id}>{post.title }</li>
                ))}
        </ul> */
            }

            {data.map((post)=>(
            <div key={post.id}>
                <img src={post.image} alt={post.title} />
                <h2>{post.title}</h2>
                <button>{post.price }</button>
            </div>
            ))

            }
        </div>
    )
}
export default Data