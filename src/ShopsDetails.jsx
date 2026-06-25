import { useParams } from "react-router-dom";
import Shop from "./Shop";

function ShopsDetails() {
    const { id } = useParams();
    const shop = Shop.find((s) => s._id === id);
    if (!shop) {
        return <h2>Product Not Found</h2>;
    }
    return (
        <div>
            <h2>{shop.name}</h2>
            <img src={shop.image} alt={shop.name} />
            <p>{shop.Description}</p>
            <h3>{shop.Price}</h3>
            <button>Add to cart</button>
        </div>
    );
}
export default ShopsDetails