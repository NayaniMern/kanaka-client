import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import axios from "axios";
import "./Style.css";

const Collections = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [filters, setFilters] = useState({
    category: [],
  });

  useEffect(() => {
    axios
      .get("https://kanaka-server.onrender.com/collections")
      .then((res) => {
        setItems(res.data);
        setFilteredItems(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Get Unique Categories
  const getUniqueCategories = (key) => {
    const values = items.map((item) => item[key]);
    return [...new Set(values)].filter(Boolean);
  };

  const categories = getUniqueCategories("category");

  // Apply Filters
  useEffect(() => {
    const filtered = items.filter((item) => {
      const matchCategory =
        filters.category.length === 0 ||
        filters.category.includes(item.category);

      return matchCategory;
    });

    setFilteredItems(filtered);
  }, [filters, items]);

  // Checkbox Handler
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    let updated = filters.category;

    if (checked) {
      updated = [...updated, value];
    } else {
      updated = updated.filter((cat) => cat !== value);
    }

    setFilters({ category: updated });
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Banner */}
      <section className="gallery-banner">
        <div className="container text-center">
          <h1 className="gallery-title">Our Exclusive Collections</h1>

          <div className="gallery-breadcrumb">
            <NavLink to="/" className="breadcrumb-link">
              Home
            </NavLink>
            <span className="separator"> / </span>
            <span className="current-page">Gallery</span>
          </div>
        </div>
      </section>

      {/* Filter Button */}
      <div className="container">
        <button
          className="btn btn-secondary mt-5"
          data-bs-target="#filterModal"
          data-bs-toggle="modal"
        >
          <i className="bi bi-funnel"></i> Filter
        </button>
      </div>

      {/* FILTER MODAL*/}
      <div className="modal fade" id="filterModal" data-bs-backdrop="static">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5
                className="text-center mb-2 fs-3 fw-bold text-uppercase"
                style={{ color: "#3B2A21" }}
              >
                Filter Collections
              </h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <div className="accordion-body mt-3">
                <h5 style={{ color: "brown" }}>Filter by Category :</h5>

                {categories.map((cat) => (
                  <div key={cat}>
                    <input
                      type="checkbox"
                      name="category"
                      value={cat}
                      onChange={handleCheckboxChange}
                      checked={filters.category.includes(cat)}
                    />
                    <label className="ms-2">{cat}</label>
                  </div>
                ))}

                <div className="mt-4">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setFilters({ category: [] })}
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Items Display */}
      <section className="container collections-area">
        <h1 className="my-5">Jewellery Collections</h1>

        <div className="row overflow-hidden">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="service-data col-md-6 col-lg-3 col-xl-4 mb-3"
            >
              <div className="card bg-transparent w-100 h-100 shadow">
                <img src={item.image} className="container p-2" alt="error" />

                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <p className="fs-5 fw-bolder" style={{ color: "black" }}>
                      {item.category}
                    </p>
                    <span className="fs-6 fw-bolder">{item.purity}</span>
                  </div>

                  <h3
                    className="mb-3 text-center"
                    style={{ color: "#3B2A21" }}
                  >
                    {item.name}
                  </h3>

                  <div className="d-flex justify-content-center">
                    <p className="mb-2 fs-5 me-5">
                      <strong>Weight:</strong> {item.weight}
                    </p>
                    <p className="mb-2 fs-5">
                      <strong>Price:</strong> ₹{item.price}
                    </p>
                  </div>

                  <button className="view-btn">
                    <Link to={`/CollectionDetails/${item._id}`}>
                      View Details
                    </Link>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Collections;
