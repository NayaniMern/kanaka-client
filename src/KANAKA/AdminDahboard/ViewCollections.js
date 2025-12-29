import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Admin.css";

const ViewCollections = () => {
  const [jewellery, setJewellery] = useState([]);
  const [_id, setId] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  
  const [price, setPrice] = useState("");
  const [purity, setPurity] = useState("");
  const [weight, setWeight] = useState("");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState("");

  useEffect(() => {
    axios
      .get(`https://kanaka-server.onrender.com/collections`)
      .then((res) => setJewellery(res.data))
      .catch((err) => console.log(err));
  });

  const deleteJewellery = (id) => {
    axios
      .delete(`https://kanaka-server.onrender.com/collections/${id}`)
      .then(() => alert("Product Deleted"))
      .catch((err) => console.log(err));
  };

  const getOneRecord = (id) => {
    axios
      .get(`https://kanaka-server.onrender.com/collections/${id}`)
      .then((res) => {
        const data = res.data;
        setId(data._id);
    
        setName(data.name);
        setCategory(data.category);
        setImage(data.image);
       ;
        setPrice(data.price);
        setPurity(data.purity);
        setWeight(data.weight);
       
        setDescription(data.description);
        setFeatures(data.features || []);
      })
      .catch((err) => console.log(err));
  };

  const updateJewellery = (e) => {
    e.preventDefault();
    axios
      .put(`https://kanaka-server.onrender.com/collections/${_id}`, {
        _id,
     
        name,
        category,
        image,
        
        price,
        purity,
        weight,
     
        description,
        features,
      })
      .then(() => alert("Product Updated"))
      .catch((err) => console.log(err));
  };

  const handleAddFeature = () => {
    if (featureInput.trim() !== "") {
      setFeatures((prev) => [...prev, featureInput]);
      setFeatureInput("");
    }
  };

  const handleRemoveFeature = (feature) => {
    setFeatures(features.filter((f) => f !== feature));
  };

  return (
    <div className="container viewjwellery">
      <h3 className="text-center mb-5 mt-5">View Jewellery Products</h3>
      <table className="table table-bordered">
        <thead>
          <tr className="text-center">
         
            <th>Image</th>
            
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Purity</th>
            <th>Weight</th>
          
            <th>Description</th>
         
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {jewellery.map((item) => (
            <tr key={item.id} className="text-center">
            
              <td><img src={item.image} className="w-75 h-75" alt="error" /></td>
             
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.price}</td>
              <td>{item.purity}</td>
              <td>{item.weight}</td>
             
              <td>{item.description}</td>
             
              <td>
                <button
                  onClick={() => getOneRecord(item._id)}
                  data-bs-target="#update"
                  data-bs-toggle="modal"
                  className="btn btn-primary me-2 mb-2"
                >
                  <i className="bi bi-pencil-square"></i>
                </button>
                <button
                  onClick={() => deleteJewellery(item._id)}
                  className="btn btn-danger"
                >
                  <i className="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Update Modal */}
      <div className="modal fade" id="update" data-bs-backdrop="static">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="fs-4 fw-bold" style={{color:"#3B2A21"}}>Update Jewellery Product</h5>
              <button data-bs-dismiss="modal" className="btn-close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={updateJewellery}>
               
                <input
                  type="text"
                  value={name}
                  className="form-control mb-3"
                  placeholder="Product Name"
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="text"
                  value={category}
                  className="form-control mb-3"
                  placeholder="Category"
                  onChange={(e) => setCategory(e.target.value)}
                />
                <input
                  type="text"
                  value={image}
                  className="form-control mb-3"
                  placeholder="Image URL"
                  onChange={(e) => setImage(e.target.value)}
                />
              
              
             
                <input
                  type="number"
                  value={price}
                  className="form-control mb-3"
                  placeholder="Price"
                  onChange={(e) => setPrice(e.target.value)}
                />
                <input
                  type="text"
                  value={purity}
                  className="form-control mb-3"
                  placeholder="Purity (18K, 22K)"
                  onChange={(e) => setPurity(e.target.value)}
                />
                <input
                  type="text"
                  value={weight}
                  className="form-control mb-3"
                  placeholder="Weight"
                  onChange={(e) => setWeight(e.target.value)}
                />
             
                <textarea
                  value={description}
                  className="form-control mb-3"
                  placeholder="Description (~100 words)"
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />

                {/* Feature Input */}
                <div className="mb-3">
                  <input
                    type="text"
                    value={featureInput}
                    className="form-control"
                    placeholder="Add Feature"
                    onChange={(e) => setFeatureInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-success mt-2"
                    onClick={handleAddFeature}
                  >
                    Add Feature
                  </button>
                </div>

                {/* Display Features */}
                <div className="mb-3">
                  <ul>
                    {features.map((feature, index) => (
                      <li key={index}>
                        {feature}{" "}
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemoveFeature(feature)}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <button type="submit" className="form-control btn btn-secondary">
                  Update Product
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCollections;
