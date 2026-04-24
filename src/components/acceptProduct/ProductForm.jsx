import axios from "axios";
import React, { useState } from "react";
import "./ProductForm.css"; // Import CSS for styling

const ProductForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [discount, setDiscount]= useState("");
  const [rating,setRating]=useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/products", {
        name,
        price,
        description,
        image,
        discount,
        rating,

      });
      alert("Product added successfully!");
      setName("");
      setPrice("");
      setDescription("");
      setImage("");
      setDiscount("");
      setRating("");

    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="product-form-container">
      <form onSubmit={handleSubmit} className="product-form">
        <h2>Add Product</h2>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Discount"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
        />
          <input
          type="number"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <button type="submit" className="submit-btn">Add Product</button>
      </form>
    </div>
  );
};

export default ProductForm;
