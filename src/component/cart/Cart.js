import { useContext, useState } from "react";
import Modal from "../U.I/Modal";
import CartContext from "../Store/CartContext";
import CartItem from "./CartItem";
import classes from "./Cart.module.css";
import CheckoutForm from "./CheckoutForm";

const Cart = (props) => {
  const [showCheckout, setshowCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [didSubmit, setDidSubmit] = useState(false);

  const cartCtx = useContext(CartContext);
  const hasItems = cartCtx.items.length > 0;

  const totalAmount = `$${cartCtx.totalAmount.toFixed(2)}`;

  const addItemHandler = (item) => {
    cartCtx.addItem({ ...item, amount: 1 });
  };

  const removeItemHandler = (id) => {
    cartCtx.removeItem(id);
  };

  const submitHandler = async (udata) => {
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://meals-38eac-default-rtdb.firebaseio.com/orders.json",
        {
          method: "POST",
          body: JSON.stringify({
            user: udata,
            orderedItems: cartCtx.items,
            totalAmount: cartCtx.totalAmount,
            date: new Date().toISOString(),
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send order");
      }

      setDidSubmit(true);
      setshowCheckout(false);

      if (cartCtx.clearcart) {
        cartCtx.clearcart();
      }
    } catch (error) {
      alert("Something went wrong while placing order!");
    }

    setIsSubmitting(false);
  };

  let modalContent = (
    <>
      <ul style={{ maxHeight: "60vh", overflowY: "auto" }}>
        {cartCtx.items.map((item) => (
          <CartItem
            key={item.id}
            name={item.name}
            amount={item.amount}
            price={item.price}
            onAdd={() => addItemHandler(item)}
            onRemove={() => removeItemHandler(item.id)}
          />
        ))}
      </ul>

      <div className={classes.total}>
        <h2>Total Amount</h2>
        <h2>{totalAmount}</h2>
      </div>

      {!showCheckout && (
        <div className={classes.actions}>
          <button className={classes["button--alt"]} onClick={props.onClose}>
            Cancel
          </button>
          <button
            className={classes.button}
            onClick={() => setshowCheckout(true)}
            disabled={!hasItems}
          >
            Order
          </button>
        </div>
      )}

      {showCheckout && (
        <CheckoutForm
          onClose={() => setshowCheckout(false)}
          onConfirm={submitHandler}
        />
      )}
    </>
  );

  if (isSubmitting) {
    modalContent = <p style={{ textAlign: "center" }}>loading...</p>;
  }

  if (didSubmit) {
    modalContent = (
      <>
        <p style={{ textAlign: "center" }}>
           Order Placed Successfully!
        </p>
        <div className={classes.actions}>
          <button className={classes.button} onClick={props.onClose}>
            Close
          </button>
        </div>
      </>
    );
  }

  return <Modal onClose={props.onClose}>{modalContent}</Modal>;
};

export default Cart;