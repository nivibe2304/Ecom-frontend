import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// import './Home.css'
import App from './App.jsx'
// import Shops from './Shops.jsx'
// import ShopsDetails from './ShopsDetails.jsx'


createRoot(document.getElementById('root')).render(
  <>
    {/* <Home />
    <Shops />
    <ShopsDetails /> */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </>,
)
