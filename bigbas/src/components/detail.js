import React from "react";
import { useSearchParams } from "react-router";
import { useSelector } from "react-redux";

function Details() {
  let [p] = useSearchParams();
  let index = Number(p.get("index"));
  let fruits = useSelector((state) => state.data.fruits);
  let item = fruits[index];

  return (
     <div className="detailsinside">
       <div className="details">
     
      <img src={item.img}/>
      <h1>{item.name}</h1>
      <h5>price:${item.price}</h5>
      <p>{item.description}</p>
      <h3>Rating:{item.rating}</h3>
       <h4>{item.inStock ? "In Stock" : "Out of Stock"}</h4>
       
    </div>
    </div>
  );
}

export default Details;