import React, { useContext, useRef, useState } from 'react';
import CartContext from '../Store/CartContext';
import classes from './CheckoutForm.module.css';

function CheckoutForm(props) {
  const cartCtx = useContext(CartContext);
  const nameRef = useRef();
  const pincodeRef = useRef();
  const addressRef = useRef();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const SubmitHandler = (e) => {
    e.preventDefault();

    const enteredData = {
      name: nameRef.current.value,
      pincode: pincodeRef.current.value,
      address: addressRef.current.value,
    };

    props.onConfirm(enteredData);
    setIsSubmitted(true);

    console.log(enteredData, cartCtx.items);
  };

  if (isSubmitted) {
    return (
      <div className={classes.success}>
        <h2>Your Order Placed Successfully</h2>
        <button className={classes.submit} onClick={props.onClose}>
          Close
        </button>
      </div>
    );
  }

  return (
    <form className={classes.form} onSubmit={SubmitHandler}>
      <div className={classes.control}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" ref={nameRef} />
      </div>
      <div className={classes.control}>
        <label htmlFor="pincode">Pin Code</label>
        <input id="pincode" type="text" ref={pincodeRef} />
      </div>
      <div className={classes.control}>
        <label htmlFor="address">Address</label>
        <input id="address" type="text" ref={addressRef} />
      </div>
      <div className={classes.actions}>
        <button
          type="button"
          className={classes.cancel}
          onClick={props.onClose}
        >
          Cancel
        </button>
        <button type="submit" className={classes.submit}>
          Confirm Order
        </button>
      </div>
    </form>
  );
}

export default CheckoutForm;
