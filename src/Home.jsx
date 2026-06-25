import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <>
      <div className='header'>
        <div className="container">
          <img src="/images/deliverytruck.png" alt="Truck" className='icons' />
          <div style={{ display: "flex", gap: "40px", justifyContent: "center", alignItems: "center" }}>
            <span>Free Shipping on orders over $50</span>
            <p>|</p>
            <p>Get 10% off on your first order - Use code: <b>GLOW10</b></p>
          </div>
          <img src="/images/discount.png" alt="Discount" className='icons' />
        </div>
        <nav>
          <div className="navbar">
            <img src="/images/logo.jpg" alt="Logo" className="logo" />
            <div className="nav-links">
              <Link to="/home" style={{ color: "black", textDecoration: "none" }}>HOME</Link>
              <Link to="/shops" style={{ color: "black", textDecoration: "none" }}>SHOP</Link>
              <Link to="/bestsellers" style={{ color: "black", textDecoration: "none" }}>BEST SELLERS</Link>
              <Link to="/newarrivals" style={{ color: "black", textDecoration: "none" }}>NEW ARRIVALS</Link>
              <Link to="/aboutus" style={{ color: "black", textDecoration: "none" }}>ABOUT US</Link>
            </div>
            <div className='nav-icons'>
              <img src="/images/search.png" alt="Search" className="nav-icons-img" />
              <img src="/images/user.png" alt="User" className="nav-icons-img" />
              <img src="/images/bag.png" alt="Shopping-Bag" className="nav-icons-img" />
            </div>
          </div>
        </nav>
      </div>
      <section className="hero">
        <div className="banner">
          <img src="/images/banner.jpg" alt="Banner" className="banner-img" />


          <div className="banner-content">
            <span className="banner-tag">BEAUTY ESSENTIALS</span>

            <h1 className="banner-title"><span>Enhance Your</span><br/><span>Natural Beauty</span></h1>

            <p className="banner-description">
              <span>Discover premium skincare, makeup, fragrances, and haircare</span><br/>
              <span>products designed to help you look and feel your best every day.</span>
            </p>

            <div className="banner-buttons">
              <button className="shop-btn">SHOP NOW</button>
              <button className="explore-btn">EXPLORE COLLECTION →</button>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
export default Home;


/* 
function Home() {
  return (
    <div>
      <h1>Home</h1>
    </div>
  );
}


export default Home; */