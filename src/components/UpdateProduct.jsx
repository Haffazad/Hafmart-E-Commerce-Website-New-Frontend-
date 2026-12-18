import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const UpdateProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [image, setImage] = useState();
  const [updateProduct, setUpdateProduct] = useState({
    productId: "",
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
    releaseDate: "",
    updatedAt: "",
    productQuantity: "",
    productImage: {
      imagename: ""
    },
    available: false,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/hafmart/product/${id}`
        );

        setProduct(response.data);
      
        const responseImage = await axios.get(
          `http://localhost:8080/hafmart/product/${id}/image`,
          { responseType: "blob" }
        );
        // const imageFile = await converUrlToFile(
        //   responseImage.data,
        //   response.data.productImage?.imageName || "product-image.jpg"
        // );
       const imageFile = await converUrlToFile(
          responseImage.data,
          response.data.productImage?.imageName
            ? response.data.productImage.imageName
            : "product-image.jpg"
        );
        setImage(imageFile);
        setUpdateProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    console.log("image Updated", image);
  }, [image]);



  const converUrlToFile = async(blobData, fileName) => {
    const file = new File([blobData], fileName, { type: blobData.type });
    return file;
  }
 
  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("images", image)
    console.log("productsdfsfsf", updateProduct)
    const updatedProduct = new FormData();
    updatedProduct.append("imageFile", image);
    updatedProduct.append(
      "product",
      new Blob([JSON.stringify(updateProduct)], { type: "application/json" })
    );
  

  console.log("formData : ", updatedProduct)
   
    const formData = new FormData();

    // formData.append(
    //   "product",
    //   new Blob([JSON.stringify(updateProduct)], { type: "application/json" })
    // );
     axios
      .put(`http://localhost:8080/hafmart/product/${id}`, updatedProduct, {
        // headers: {
        //   "Content-Type": "multipart/form-data",
        // },
      })
      .then((response) => {
        console.log("Product updated successfully:", updatedProduct);
        alert("Product updated successfully!");
      })
      .catch((error) => {
        console.error("Error updating product:", error);
        console.log("product unsuccessfull update",updateProduct)
        alert("Failed to update product. Please try again.");
      });
  };
 

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setUpdateProduct({
  //     ...updateProduct,
  //     [name]: value,
  //   });
  // };

    // const handleChange = (e) => {
    //   const { name, value } = e.target;

    //   if (name.includes(".")) {
    //     const [parent, child] = name.split(".");
    //     setUpdateProduct((prev) => ({
    //       ...prev,
    //       [parent]: {
    //         ...prev[parent],
    //         [child]: value,
    //       },
    //     }));
    //   } else {
    //     setUpdateProduct((prev) => ({
    //       ...prev,
    //       [name]: value,
    //     }));
    //   }
    // };

    const handleChange = (e) => {
      const { name, value, type } = e.target;
      const parsedValue = type === "number" && value !== "" ? Number(value) : value;

      if (name.includes(".")) {
        const [parent, child] = name.split(".");
        setUpdateProduct((prev) => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: parsedValue,
          },
        }));
      } else {
        setUpdateProduct((prev) => ({
          ...prev,
          [name]: parsedValue,
        }));
      }
    };


//   const handleChange = (e) => {
//   const { name, value } = e.target;
//   setProduct((prevProduct) => ({
//     ...prevProduct,
//     [name]: value,
//   }));
// };

  
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };
  

  return (
    <div className="update-product-container">
      <div className="center-container">
        <h1>Update Product</h1>
        <form className="row g-3 pt-5" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Name</h6>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder={product.productName}
              value={updateProduct.productName}
              onChange={handleChange}
              name="productName"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Brand</h6>
            </label>
            <input
              type="text"
              name="productBrand.brandName"
              className="form-control"
              placeholder={product.productBrand?.brandName}
              value={updateProduct.productBrand?.brandName}
              onChange={handleChange}
              id="brand"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Brand Description</h6>
            </label>
            <input
              type="text"
              name="productBrand.brandDescription"
              className="form-control"
              placeholder={product.productBrand?.brandDescription}
              value={updateProduct.productBrand?.brandDescription}
              onChange={handleChange}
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
              placeholder={product.productDescription}
              name="productDescription"
              onChange={handleChange}
              value={updateProduct.productDescription}
              id="description"
            />
          </div>
          <div className="col-5">
            <label className="form-label">
              <h6>Price</h6>
            </label>
            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              value={updateProduct.productPrice}
              placeholder={product.productPrice}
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
              value={updateProduct.productCategory?.productCategoryName}
              placeholder={product.productCategory?.productCategoryName}
              onChange={handleChange}
              name="productCategory.productCategoryName"
              id="productCategory"
            >
              <option value="">Select category</option>
              <option value="laptop">Laptop</option>
              <option value="headphone">Headphone</option>
              <option value="mobile">Mobile</option>
              <option value="electronics">Electronics</option>
              <option value="toys">Toys</option>
              <option value="fashion">Fashion</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">
              <h6>Category Description</h6>
            </label>
            <input
              type="text"
              name="productCategory.productCategoryDescription"
              className="form-control"
              placeholder={product.productCategory?.productCategoryDescription}
              value={updateProduct.productCategory?.productCategoryDescription}
              onChange={handleChange}
              id="brand"
            />
          </div>
          <div className="col-md-4">
          <label className="form-label">
            <h6>Release Date</h6>
          </label>
          <input
            type="date"
            className="form-control"
            value={updateProduct.releaseDate || ""}
            name="releaseDate"
            onChange={handleChange}
            id="releaseDate"
          />
        </div>
        {/* <div className="col-md-4">
          <label className="form-label">
            <h6>Updated At</h6>
          </label>
          <input
            type="date"
            className="form-control"
            value={product.updatedAt}
            name="updatedAt"
            onChange={handleChange}
            id="updatedAt"
          />
        </div> */}

        <div className="col-md-4">
            <label className="form-label" htmlFor="updatedAt">
              <h6>Updated At</h6>
            </label>
            <input
              type="date"
              className="form-control"
              value={
                updateProduct.updatedAt
                  ? new Date(updateProduct.updatedAt).toISOString().split("T")[0]
                  : ""
              }
              name="updatedAt"
              onChange={(e) => setUpdateProduct({ ...updateProduct, updatedAt: e.target.value })}
              id="updatedAt"
            />
        </div>
          <div className="col-md-4">
            <label className="form-label">
              <h6>Stock Quantity</h6>
            </label>
            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              placeholder={product.productQuantity}
              value={updateProduct.productQuantity ?? ""}
              name="productQuantity"
              id="productQuantity"
            />
          </div>
          <div className="col-md-8">
            <label className="form-label">
              <h6>Image</h6>
            </label>
            <img
              src={image ? URL.createObjectURL(image) : "Image unavailable"}
              alt={product.productImage?.imageName}
              style={{
                width: "35%",
                height: "90px",
                objectFit: "cover",
                padding: "5px",
                margin: "0",
              }}
            />
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
              placeholder="Upload image"
              name="imageUrl"
              id="imageUrl"
            />
          </div>
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="available"
                id="gridCheck"
                checked={updateProduct.available}
                onChange={(e) =>
                  setUpdateProduct({ ...updateProduct, available: e.target.checked })
                }
              />
              <label className="form-check-label">Product Available</label>
            </div>
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;
