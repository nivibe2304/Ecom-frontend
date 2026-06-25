import { Link } from "react-router-dom";
// import Shop from "./Shop";
import { useEffect } from "react";
import { useState } from "react";

function Shops() {
    const[products, setProduct] = useState([]);

    async function getdata() {
        const data = await fetch("http://localhost:3000/getproducts");
        const result = await data.json();
        console.log(result);
        setProduct(result);
    }
    useEffect(()=> {
        getdata();

    }, []); //dependency array

    return (
        <>
            <h2>Shops by Category</h2>
            {
                products.map((s) => (
                    <Link
                        key={s._id}
                        to={`/Shop/${s._id}`}
                    >
                        <div>
                            <img src={s.image} alt={s.name}></img>
                            <h4>{s.name}</h4>
                            <p>{s.price}</p>
                        </div>
                    </Link>
                )
                )
            }
        </>
    );
}
export default Shops;




