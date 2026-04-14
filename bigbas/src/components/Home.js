import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaHeart, FaCartPlus, FaRegHeart } from "react-icons/fa";
import { addItem, increment, decrement, selectheart } from "../components/redux/slice";
import './product.css';
import { useNavigate } from 'react-router';

function Home() {

  let fruits = useSelector((state) => state.data.fruits);
  let dispatch = useDispatch();
  let nav = useNavigate();

 
  let [showCart, setShowCart] = useState(false);

  let cartItems = fruits.filter(item => item.isadded==true);

  let totalamount=cartItems.map(a=>a.count*a.price)
                    .reduce((a,b)=>a+b,0)
                    

  return (
    <div>
    <div className='nav'>
        <img src="https://tse2.mm.bing.net/th/id/OIP.qwOYMYAz7nJSPFbjssIjxgHaHa" alt="logo"/>
     <span>
          <FaHeart className='icon1' onClick={() => nav("/Selected")}/>

          <FaCartPlus className='icon2' onClick={() => setShowCart(!showCart)}/>
          {/* <FaUser className="icon3" onClick={() => nav("/profile")}
 /> */}
{showCart ? 
  <div className="cartsidebar">
    <h3>My Cart</h3>
      <table className="carttable">
       <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
         {cartItems.map(item => (
            <tr>
              <td>{item.name}</td>
              <td>{item.count}</td>
              <td>{item.price}</td>
              <td>{item.price * item.count}</td>
            </tr>
            
          ))}
           <tr className='grandtotal'>
            <td colspan="3" > Total Amount</td>
            <td>{totalamount}</td>
          </tr>
      </table>
    </div>
 : null}
 


          
 </span>
      </div>
     <div className='banner'></div>
        <div className='fullcontainer'>
        {fruits.map((item, index) => (
          <div className='card' key={item.id}>
          <img
              src={item.img}
              alt={item.name}
              onClick={() => nav(`/details?index=${index}`)}
            />
            <h4>Fresh!</h4>
            <h3>{item.name}</h3>
            <p>Price: ${item.price}</p>
            <p>{item.inStock ? "In Stock" : "Out of Stock"}</p>

            <div className='btn'>
            <span onClick={() => dispatch(selectheart(index))}>
                {item.isselected ? (
                  <FaHeart className='logo3' />
                ) : (
                  <FaRegHeart className='logo4' />
                )}
              </span>

              <div className='btncontainer'>
                {item.count === 0 ? (
                  <button
                    className="newbtnadd"
                    onClick={() => dispatch(addItem(index))}
                  >
                    ADD
                  </button>
                ) : (
                  <div className='newbtncount'>
                    <button className="newbtncount1" onClick={() => dispatch(decrement(index))}>-</button>
                    <div className='numb'>{item.count}</div>
                    <button  className="newbtncount2" onClick={() => dispatch(increment(index))}>+</button>
                  </div>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

   


    </div>
  );
}

export default Home;
