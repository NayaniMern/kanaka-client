import axios from "axios";
import React, { useState } from "react";
import "./Style.css";

const AddCollections = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(""); 
  const [image, setImage] = useState("");
  
  const [price, setPrice] = useState("");
  const [purity, setPurity] = useState("");
  const [weight, setWeight] = useState("");

  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    axios
      .post(`https://kanaka-server.onrender.com/collections`, {
  
        name,
        category,
        image,
      
        price,
        purity,
        weight,
    
        description,
        features,
      })
      .then((res) => {
        alert("You have successfully added Jewellery Product!");


        setName("");
        setCategory("");
        setImage("");
      
        setPrice("");
        setPurity("");
        setWeight("");
     

        setDescription("");
        setFeatures([]);
        setFeatureInput("");
      })
      .catch((err) => console.log(err));
  };

  const handleAddFeature = () => {
    if (featureInput.trim() !== "") {
      setFeatures((prev) => [...prev, featureInput]);
      setFeatureInput("");
    }
  };

  return (
    <div className="container p-5 addcollections">
      <h3 className="text-center text-uppercase mb-4">Add Jewellery Product</h3>
      <div className="row justify-content-center">
        <div className="col-md-12 col-lg-12">
          <form className="container col-9" onSubmit={submitHandler}>
           

            <div className="form-floating mb-3">
              <input
                type="text"
                value={name}
                className="form-control"
                placeholder="Enter Product Name"
                onChange={(e) => setName(e.target.value)}
              />
              <label>Product Name</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                value={category}
                className="form-control"
                placeholder="Enter Category"
                onChange={(e) => setCategory(e.target.value)}
              />
              <label>Category</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                value={image}
                className="form-control"
                placeholder="Image URL "
                onChange={(e) => setImage(e.target.value)}
              />
              <label>Image URL </label>
            </div>

            

            

           

            <div className="form-floating mb-3">
              <input
                type="number"
                value={price}
                className="form-control"
                placeholder="Enter Price"
                onChange={(e) => setPrice(e.target.value)}
              />
              <label>Price</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                value={purity}
                className="form-control"
                placeholder="Enter Purity (18K, 22K)"
                onChange={(e) => setPurity(e.target.value)}
              />
              <label>Purity</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                value={weight}
                className="form-control"
                placeholder="Enter Weight"
                onChange={(e) => setWeight(e.target.value)}
              />
              <label>Weight</label>
            </div>

           

            <div className="form-floating mb-3">
              <textarea
                value={description}
                className="form-control"
                placeholder="Enter Description"
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
              />
              <label>Description</label>
            </div>

            {/* Features Section */}
            <div className="form-floating mb-3">
              <input
                type="text"
                value={featureInput}
                className="form-control"
                placeholder="Add a product feature"
                onChange={(e) => setFeatureInput(e.target.value)}
              />
              <label>Add a Product Feature</label>
            </div>

            <button
              type="button"
              className="btn btn-primary mb-3"
              onClick={handleAddFeature}
            >
              Add Feature
            </button>

            {features.length > 0 && (
              <div className="mb-3">
                <ul>
                  {features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            <button type="submit" className="form-control btn btn-secondary">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCollections;
