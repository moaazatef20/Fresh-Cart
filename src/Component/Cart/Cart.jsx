import React, { useContext } from "react";
import { cartContext } from "../../Context/CartContext";
import { Link } from "react-router-dom";
import {Helmet} from "react-helmet";

export default function Cart() {
  const {
    isLoading,
    cartProducts,
    totalCartPrice,
    totalCartItems,
    removeProductFromCart,
    updateProductQty,
  } = useContext(cartContext);

  async function handleRemove(id) {
    await removeProductFromCart(id);
  }

  async function handleUpdate(id, newQuantity) {
    await updateProductQty(id, newQuantity);
  }

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <i className="fas fa-spinner fa-spin fa-3x"></i>
      </div>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <div className="text-center my-5">
        <h2>Your cart is empty.</h2>
        <Link to="/products" className="btn bg-main text-white mt-3">
          Shop Now
        </Link>
      </div>
    );
  }

  return <>
  <Helmet>
    <title>Cart</title>
  </Helmet>
  <div className="container my-5 p-4 bg-light rounded shadow">
      <h2 className="mb-3">Shopping Cart</h2>
      <p className="text-muted">
        Total Items: <span className="fw-bold text-main">{totalCartItems}</span>
      </p>
      <h4 className="fw-bold mb-4">
        Total Price:{" "}
        <span className="text-main">{totalCartPrice.toFixed(2)} EGP</span>
      </h4>

      {cartProducts.map((product) => (
        <div
          key={product.id}
          className="row border-bottom py-3 align-items-center"
        >
          <div className="col-md-1">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-100"
            />
          </div>

          <div className="col-md-9">
            <h5 className="h6 mb-1">{product.title}</h5>
            <p className="fw-bold text-main mb-0">
              {product.price.toFixed(2)} EGP
            </p>
          </div>

          <div className="col-md-2">
            <div className="d-flex align-items-center mb-2">
              <button
                onClick={() => handleUpdate(product.id, product.quantity - 1)}
                className="btn btn-sm btn-outline-secondary"
              >
                -
              </button>
              <span className="mx-2">{product.quantity}</span>
              <button
                onClick={() => handleUpdate(product.id, product.quantity + 1)}
                className="btn btn-sm btn-outline-secondary"
              >
                +
              </button>
            </div>
            <button
              onClick={() => handleRemove(product.id)}
              className="btn btn-sm btn-danger w-100"
            >
              <i className="fas fa-trash-alt me-1"></i> Remove
            </button>
          </div>
        </div>
      ))}

      <button className="btn bg-main text-white mt-4 w-100">
        Proceed to Checkout
      </button>
    </div>
  </>
}