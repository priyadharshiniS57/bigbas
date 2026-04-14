import React from "react";
import { useSelector } from "react-redux";

function Selected() {
  let fruits = useSelector((state) => state.data.fruits);
  let selectedItems = fruits.filter(f => f.isselected==true);

  return (
    <div className="fullcontainer">
      {selectedItems.map(item => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
             <h4>{item.description}</h4>
            <p>₹{item.price}</p>
          </div>
        ))
      }
    </div>
  );
}

export default Selected;
