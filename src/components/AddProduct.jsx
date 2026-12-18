import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    productName: "",
    productBrand: {
      brandName: "",
      brandDescription: "",
    },
    productDescription: "",
    productPrice: "",
    productCategory: {
      productCategoryName: "",
      productCategoryDescription: ""
    },
    productQuantity: "",
    releaseDate: "",
    updatedAt: "",
    productImage: {
      imagename: ""
    },
    available: false,
  });
  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    // setProduct({...product, image: e.target.files[0]})
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("productImage", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    axios
      .post("http://localhost:8080/hafmart/addProduct", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log("Product added successfully:", response.data);
        alert("Product added successfully");
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        alert("Error adding product");
      });
  };

  return (
    <div className="container">
    <div className="center-container">
      <form className="row g-3 pt-5" onSubmit={submitHandler}>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Name</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Product Name"
            onChange={handleInputChange}
            value={product.productName}
            name="productName"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Brand Name</h6>
          </label>
          <input
            type="text"
            name="productBrand"
            className="form-control"
            placeholder="Enter your Brand"
            value={product.productBrand.brandName}
             onChange={(e) =>
              setProduct({
                ...product,
                productBrand: { ...product.productBrand, brandName: e.target.value },
              })
            }
            id="brand"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Brand Description</h6>
          </label>
          <input
            type="text"
            name="productBrand"
            className="form-control"
            placeholder="Enter your Brief Brand Description"
            value={product.productBrand.brandDescription}
             onChange={(e) =>
              setProduct({
                ...product,
                productBrand: { ...product.productBrand, brandDescription: e.target.value },
              })
            }
            id="brand"
          />
        </div>
        <div className="col-12">
          <label className="form-label">
            <h6>Description</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Add product description"
            value={product.productDescription}
            name="productDescription"
            onChange={handleInputChange}
            id="desc"
          />
        </div>
        <div className="col-5">
          <label className="form-label">
            <h6>Price</h6>
          </label>
          <input
            type="number"
            className="form-control"
            placeholder="Eg: #1000"
            onChange={handleInputChange}
            value={product.productPrice}
            name="productPrice"
            id="productPrice"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Category</h6>
          </label>
          <select
            className="form-select"
            value={product.productCategory.productCategoryName}
             onChange={(e) =>
              setProduct({
                ...product,
                productCategory: { ...product.productCategory, productCategoryName: e.target.value },
              })
            }
            name="productCategory"
            id="productCategory"
          >
            <option value="">Select category</option>
            <option value="Laptop">Laptop</option>
            <option value="Headphone">Headphone</option>
            <option value="Mobile">Mobile</option>
            <option value="Electronics">Electronics</option>
            <option value="Toys">Toys</option>
            <option value="Fashion">Fashion</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Category Description</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter category description"
            value={product.productCategory.productCategoryDescription}
            onChange={(e) =>
              setProduct({
                ...product,
                productCategory: { ...product.productCategory, productCategoryDescription: e.target.value },
              })
            }
            name="productCategoryDescription"
            id="productCategoryDescription"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">
            <h6>Product Quantity</h6>
          </label>
          <input
            type="number"
            className="form-control"
            placeholder="Stock Remaining"
            onChange={handleInputChange}
            value={product.productQuantity}
            name="productQuantity"
            // value={`${stockAlert}/${stockQuantity}`}
            id="productQuantity"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">
            <h6>Release Date</h6>
          </label>
          <input
            type="date"
            className="form-control"
            value={product.releaseDate}
            name="releaseDate"
            onChange={handleInputChange}
            id="releaseDate"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">
            <h6>Updated At</h6>
          </label>
          <input
            type="date"
            className="form-control"
            value={product.updatedAt}
            name="updatedAt"
            onChange={handleInputChange}
            id="updatedAt"
          />
        </div>
        {/* <input className='image-control' type="file" name='file' onChange={(e) => setProduct({...product, image: e.target.files[0]})} />
    <button className="btn btn-primary" >Add Photo</button>  */}
        <div className="col-md-4">
          <label className="form-label">
            <h6>Image</h6>
          </label>
          <input
            className="form-control"
            type="file"
            onChange={handleImageChange}
          />
        </div>
        <div className="col-12">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="available"
              id="gridCheck"
              checked={product.available}
              onChange={(e) =>
                setProduct({ ...product, available: e.target.checked })
              }
            />
            <label className="form-check-label">Product Available</label>
          </div>
        </div>
        <div className="col-12">
          <button
            type="submit"
            className="btn btn-primary"
            // onClick={submitHandler}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default AddProduct;
