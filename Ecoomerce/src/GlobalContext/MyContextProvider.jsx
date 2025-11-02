import React, { createContext, useState ,} from "react";
import { toast ,ToastContainer} from "react-toastify";

// import { useParams } from "react-router-dom";

// Create the context
export const Context = createContext();

const MyContextProvider = ({ children }) => {


    let[cart, setCart] = useState([]);
    let[navc,setNavc]=useState(0)

    let addToCart=(product)=>{
        setCart(current=>{
            let have=current.find((item)=>item.id===product.id);
            if(have){
           toast.info("The product has been already Added")
           

                return current
            }
            else{
                setNavc(navc+1)
                return [...current, { ...product, quantity: 1 }]; 
                
                  

            }
        })
        
      
        
      

    }
     const removeToCart = (id) => {
  setCart(current => current.filter(item => item.id !== id));
  setNavc(navc-1)
  toast.info("Removed successfully");
};

        
      

    
    let increaseQuantity = (productId) => {
    setCart(current =>
        current.map(item =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        )
    );
};

let decreaseQuantity = (productId) => {
    setCart(current =>
        current.map(item =>
            item.id === productId
                ? { ...item, quantity: Math.max(1, item.quantity - 1) } // min 1
                : item
        )
    );
};

    
   
    
    
    let [userDisplay,setUserDispaly]=useState(false)

   
    let showUser=()=>{
        setUserDispaly(!userDisplay)
       
        
    }
   
    
  

    return (
        <Context.Provider value={{ cart ,userDisplay,showUser,addToCart ,increaseQuantity,decreaseQuantity,removeToCart,navc,setNavc}}>
            {children}
        </Context.Provider>
    );
}

export default MyContextProvider;

// 📁 src/GlobalContext/MyContextProvider.jsx
// import React, { createContext, useState, useEffect } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // Create Context
// export const Context = createContext();

// const MyContextProvider = ({ children }) => {
//   // 🛒 CART STATES
//   const [cart, setCart] = useState([]);
//   const [navc, setNavc] = useState(0);

//   // 🌐 GLOBAL PRODUCT LIST
//   const [cards, setCards] = useState([]);

//   // 👤 USER DISPLAY TOGGLE
//   const [userDisplay, setUserDisplay] = useState(false);

//   // ======================================================
//   // 🔹 FETCH PRODUCTS ONCE GLOBALLY
//   const fetchCards = async () => {
//     try {
//       const res = await fetch("https://fakestoreapi.com/products");
//       const data = await res.json();
//       setCards(data);
//     } catch (err) {
//       console.error("Error fetching products:", err);
//     }
//   };

//   useEffect(() => {
//     fetchCards();
//   }, []);

//   // ======================================================
//   // 🔹 CART FUNCTIONS
//   const addToCart = (product) => {
//     setCart((current) => {
//       const exists = current.find((item) => item.id === product.id);
//       if (exists) {
//         toast.info("🛍️ Product already added to cart!");
//         return current;
//       } else {
//         toast.success("✅ Added to cart!");
//         setNavc((prev) => prev + 1);
//         return [...current, { ...product, quantity: 1 }];
//       }
//     });
//   };

//   const removeToCart = (id) => {
//     setCart((current) => current.filter((item) => item.id !== id));
//     setNavc((prev) => Math.max(0, prev - 1));
//     toast.info("❌ Removed successfully!");
//   };

//   const increaseQuantity = (productId) => {
//     setCart((current) =>
//       current.map((item) =>
//         item.id === productId
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   };

//   const decreaseQuantity = (productId) => {
//     setCart((current) =>
//       current.map((item) =>
//         item.id === productId
//           ? { ...item, quantity: Math.max(1, item.quantity - 1) }
//           : item
//       )
//     );
//   };

//   // ======================================================
//   // 🔹 USER DISPLAY FUNCTION
//   const showUser = () => {
//     setUserDisplay(!userDisplay);
//   };

//   // ======================================================
//   return (
//     <Context.Provider
//       value={{
//         cart,
//         addToCart,
//         removeToCart,
//         increaseQuantity,
//         decreaseQuantity,
//         navc,
//         setNavc,
//         userDisplay,
//         showUser,
//         cards,
//         setCards,
//       }}
//     >
//       {children}
//       <ToastContainer position="top-center" autoClose={1500} />
//     </Context.Provider>
//   );
// };

// export default MyContextProvider;
