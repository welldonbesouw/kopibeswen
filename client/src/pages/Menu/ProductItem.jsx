import { useLocation, useParams } from "react-router-dom";
import { useProduct } from "../../hooks/useProduct";
import { useEffect, useState } from "react";
import LoaderSpinner from "../../components/LoaderSpinner";
import formatPrice from "../../utils/formatPrice";
import ColdCup from "../../assets/cold-cup.png";
import HotCup from "../../assets/hot-cup.png";

export default function ProductItem() {
   const { id } = useParams();
   const { getProduct, loading, customizations, getCustomizations } = useProduct();
   const location = useLocation();
   const [product, setProduct] = useState(location.state.product || null);
   const [availableCustomizations, setAvailableCustomizations] = useState([]);
   const sugarLevels = ["No Sugar", "Quarter Sugar", "Half Sugar", "Less Sugar", "Normal Sugar", "More Sugar"];
   const iceLevels = ["No Ice", "Quarter Ice", "Half Ice", "Less Ice", "Normal Ice", "More Ice"];
   const levels = ["0%", "25%", "50%", "75%", "100%", "125%"];
   const [sugarIndex, setSugarIndex] = useState(4);
   const [iceIndex, setIceIndex] = useState(4);

   function handleChange(e, setIndex) {
      setIndex(parseInt(e.target.value, 10));
   }
   useEffect(() => {
      getCustomizations();
   }, [getCustomizations]);

   useEffect(() => {
      // if product is null from the Link, then get product from database
      if (!product) {
         const res = getProduct(id);
         console.log("fetched product is: ", product);
         setProduct(res);
      }

      setAvailableCustomizations(customizations.filter((customization) => customization.applicableTo.includes(product._id)));
      console.log("available customziations: ", availableCustomizations);
   }, [id, product, getProduct, customizations]);

   function handleSubmit() {
      console.log("Added to Cart");
   }

   return (
      <>
         {loading ? (
            <LoaderSpinner />
         ) : (
            <div className="relative flex flex-col w-full min-h-screen mb-32 pt-14">
               <div className="mx-auto w-[350px] mb-4">
                  <img src={product.image} alt="product image" />
               </div>
               <h1 className="mx-4 text-xl font-bold text-stone-800">{product.name}</h1>
               <h3 className="w-64 mx-4 text-sm tracking-tight text-stone-400">{product.description}</h3>
               <hr className="mx-3 my-3" />
               <form onSubmit={handleSubmit}>
                  {/* Customizations */}
                  <h3 className="mx-4 font-semibold text-stone-800">Temperature</h3>
                  <div className="flex mb-5 justify-evenly">
                     {availableCustomizations.map((item) =>
                        item.type === "temperature" ? (
                           <button key={item._id} className="flex flex-col items-center px-4 py-2 mt-2 border border-stone-200 w-44 rounded-xl">
                              <img src={item.option === "Cold" ? ColdCup : HotCup} alt="cup temperature" className="w-16 pt-2 pb-1" />
                              <h3 className="font-semibold text-stone-800">{item.option}</h3>
                           </button>
                        ) : (
                           <></>
                        )
                     )}
                  </div>
                  <h3 className="mx-4 font-semibold text-stone-800">Milk Option</h3>
                  <div className="flex mb-5 justify-evenly">
                     {availableCustomizations.map((item) =>
                        item.type === "milk" ? (
                           <button key={item._id} className="flex flex-col items-center px-4 py-8 mt-2 border border-stone-200 w-44 rounded-xl">
                              <h3 className="font-semibold text-stone-800">{item.option}</h3>
                           </button>
                        ) : (
                           <></>
                        )
                     )}
                  </div>
                  {product.category !== "food" && (
                     <>
                        <h3 className="mx-4 font-semibold text-stone-800">Sugar Level</h3>
                        <div className="relative flex flex-col items-center w-full max-w-md p-4 mx-auto">
                           <input
                              type="range"
                              min="0"
                              max={sugarLevels.length - 1}
                              value={sugarIndex}
                              onChange={(e) => handleChange(e, setSugarIndex)}
                              className="w-[360px] h-2 bg-gray-200 rounded-lg focus:outline-none cursor-pointer"
                           />
                           <div className="absolute left-0 right-0 h-20 -top-3"></div>
                           <div className="flex justify-around w-[390px] gap-6 mt-2 text-sm ps-2 text-gray-600 ">
                              {levels.map((level, index) => (
                                 <div
                                    key={index}
                                    className={`w-10 text-center ${index === sugarIndex ? "font-bold text-gray-900" : ""}`}
                                    style={{ width: `${100 / sugarLevels.length}%` }}>
                                    {level}
                                 </div>
                              ))}
                           </div>
                           <p className="mt-4 font-semibold">{sugarLevels[sugarIndex]}</p>
                        </div>
                        {/* <h3 className="mx-4 font-semibold text-stone-800">Ice Level</h3>
                        <div className="relative flex flex-col items-center w-full max-w-md p-4 mx-auto">
                           <input
                              type="range"
                              min="0"
                              max={iceLevels.length - 1}
                              value={iceIndex}
                              onChange={(e) => handleChange(e, setIceIndex)}
                              className="w-[360px] h-2 bg-gray-200 rounded-lg focus:outline-none"
                           />
                           <div className="flex justify-around w-[390px] gap-6 mt-2 text-sm ps-2 text-gray-600 ">
                              {levels.map((level, index) => (
                                 <div
                                    key={index}
                                    className={`w-10 text-center ${index === iceIndex ? "font-bold text-gray-900" : ""}`}
                                    style={{ width: `${100 / iceLevels.length}%` }}>
                                    {level}
                                 </div>
                              ))}
                           </div>
                           <p className="mt-4 font-semibold">{iceLevels[iceIndex]}</p>
                        </div> */}
                     </>
                  )}
                  {/* Add to Cart */}
                  <div className="fixed w-full py-4 bottom-16 border-t border-[#D4AE37] bg-stone-50">
                     <div className="flex justify-between mx-3">
                        <h3 className="mb-2 text-lg font-bold text-stone-800">
                           <span className="text-sm">Rp</span>
                           {formatPrice(product.price)}
                        </h3>
                        <div>Quantity</div>
                     </div>
                     <div className="w-full px-2">
                        <button className="w-full text-center bg-[#6F4E37] rounded-full py-2 text-white font-bold">Add to Cart</button>
                     </div>
                  </div>
               </form>
            </div>
         )}
      </>
   );
}
