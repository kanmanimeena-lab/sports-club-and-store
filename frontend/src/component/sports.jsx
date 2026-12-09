
import {
  Tally1,
  CirclePlus,
  Pencil,
  Search,
  Trash2
} from "lucide-react";

import { useState, useEffect } from "react";
import axios from "axios";

const Sports = () => {
  const [productname, setproductname] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [stock, setstock] = useState("");
  const [display, setdisplay] = useState([]);
  const [search, setsearch] = useState("");
  const [filtercategory, setfiltercategory] = useState("All Categories");
  const [update, setupdate] = useState("");
  const [edit, setEdit] = useState(false);

  // Category icons
  const categoryIcon = {
    Soccer: "⚽",
    Tennis: "🎾",
    "Sports Bag": "🎒",
    Basketball: "🏀",
    Cap: "🧢",
    "Water Bottle": "🥤",
    Apparel: "👕",
    Badminton: "🏸",
    "Athletic Kits": "🧰",
    "Athletic Socks": "🧦",
    "Shin Guards": "⚽",
    Accessories: "🎽"
  };

  // Get products from MongoDB
  useEffect(() => {
     axios.get("https://sports-club-and-store.onrender.com/product")
      .then((response) => {
        console.log(response.data);
        setdisplay(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const funproduct = (event) => {
    setproductname(event.target.value);
  };

  const funcat = (event) => {
    setcategory(event.target.value);
  };

  const funprice = (event) => {
    setprice(event.target.value);
  };

  const funstock = (event) => {
    setstock(event.target.value);
  };

  // Update product
  const updatehandling = () => {
    if (!update) {
      console.log("Please select a product to update");
      return;
    }

    const updated = {
      id: update,
      productname: productname,
      category: category,
      price: price,
      stock: stock
    };

axios.put("https://sports-club-and-store.onrender.com/update", updated)
      .then((response) => {
        console.log("Product updated", response.data);

        setdisplay((previousDisplay) =>
          previousDisplay.map((item) =>
            item._id === update
              ? { ...item, productname, category, price, stock }
              : item
          )
        );

        setproductname("");
        setcategory("");
        setprice("");
        setstock("");
        setupdate("");
        setEdit(false);
      })
      .catch((error) => {
        console.log("Update failed", error);
      });
  };

  // Edit product
  const edithandling = (item) => {
    setproductname(item.productname);
    setcategory(item.category);
    setprice(item.price);
    setstock(item.stock);
    setupdate(item._id);
    setEdit(true);
  };

  // Add product
  const addhandling = () => {
    const newProduct = {
      productname,
      category,
      price,
      stock
    };

 axios.post("https://sports-club-and-store.onrender.com/add", newProduct)
      .then((response) => {
        console.log("Product added");
        setdisplay((previousDisplay) => [
          ...previousDisplay,
          response.data
        ]);

        setproductname("");
        setcategory("");
        setprice("");
        setstock("");
      })
      .catch((error) => {
        console.log("Error adding product", error);
      });
  };

  // Delete product
  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

   axios.delete(`https://sports-club-and-store.onrender.com/delete/${id}`)
      .then(() => {
        setdisplay((previousDisplay) =>
          previousDisplay.filter((item) => item._id !== id)
        );
        console.log("Product deleted");
      })
      .catch((error) => {
        console.log("Error deleting product", error);
      });
  };

  // Search and category filtering
  const filteredProducts = display.filter((item) => {
    const matchesSearch = item.productname
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      filtercategory === "All Categories" ||
      item.category === filtercategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Sports Shop Header */}
      <div className="bg-[#192A42] p-5">
        <div className="flex items-center gap-3">
          <Tally1 size={60} color="#1762C5" />

          <div>
            <h1 className="text-2xl font-bold text-white">
              Sports Shop
            </h1>

            <p className="text-gray-300">
              Add, update, delete and manage your sports products
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-[#F7F8FA] p-5">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Add Product Form */}
          <div className="bg-white rounded-xl border border-[#D8DDE5] shadow-sm xl:col-span-1">

            <div className="flex items-center gap-3 p-5 border-b">
              <CirclePlus size={28} />

              <h2 className="text-[#111827] text-3xl tracking-widest">
                Add / Insert Product
              </h2>
            </div>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="p-5 space-y-5"
            >

              {/* Product Name */}
              <div>
                <label className="block font-semibold text-[#111827] mb-2">
                  Product Name *
                </label>

                <input
                  value={productname}
                  onChange={funproduct}
                  type="text"
                  placeholder="e.g., Running Shoes"
                  required
                  className="w-full border border-[#D8DDE5] rounded-lg p-3 outline-none focus:border-[#1762C5] text-black"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block font-semibold text-[#111827] mb-2">
                  Category *
                </label>

                <select
                  value={category}
                  onChange={funcat}
                  required
                  className="w-full border border-[#D8DDE5] rounded-lg p-3 text-[#111827] outline-none focus:border-[#1762C5]"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="Athletic Kits">Athletic Kits</option>
                  <option value="Athletic Socks">Athletic Socks</option>
                  <option value="Shin Guards">Shin Guards</option>
                  <option value="Soccer">Soccer</option>
                  <option value="Tennis">Tennis</option>
                  <option value="Badminton">Badminton</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Sports Bag">Sports Bag</option>
                  <option value="Water Bottle">Water Bottle</option>
                  <option value="Cap">Cap</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className="block font-semibold text-[#111827] mb-2">
                    Price (€) *
                  </label>

                  <input
                    value={price}
                    onChange={funprice}
                    type="number"
                    placeholder="0.00"
                    required
                    className="w-full border border-[#D8DDE5] rounded-lg p-3 outline-none focus:border-[#1762C5] text-black"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#111827] mb-2">
                    Stock *
                  </label>

                  <input
                    value={stock}
                    onChange={funstock}
                    type="number"
                    placeholder="0"
                    required
                    className="w-full border border-[#D8DDE5] rounded-lg p-3 outline-none focus:border-[#1762C5] text-black"
                  />
                </div>

              </div>

              {/* Add and Update Buttons */}
              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={addhandling}
                  disabled={edit}
                  className="flex-1 bg-[#1762C5] text-white font-semibold p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  + Add Product
                </button>

                <button
                  type="button"
                  onClick={updatehandling}
                  disabled={!edit}
                  className="flex-1 bg-[#159447] text-white font-semibold p-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  Update Product
                </button>

              </div>

            </form>
          </div>

          {/* Manage Products */}
          <div className="bg-white rounded-xl border border-[#D8DDE5] shadow-sm xl:col-span-2 p-5">

            <div className="mb-2">
              <h2 className="text-3xl tracking-widest text-[#111827]">
                Manage Products
              </h2>
            </div>

            <p className="text-gray-600 mb-5">
              View, search, update or delete products in the Sports Shop.
            </p>

            {/* Search */}
            <div className="flex flex-col md:flex-row gap-3 mb-5">

              <div className="flex items-center border border-[#D8DDE5] rounded-lg px-3 flex-1">
                <Search size={20} color="gray" />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setsearch(event.target.value)}
                  placeholder="Search products..."
                  className="w-full p-3 outline-none text-black"
                />
              </div>

              <select
                value={filtercategory}
                onChange={(event) => setfiltercategory(event.target.value)}
                className="border border-[#D8DDE5] rounded-lg p-3 bg-[#35245C] text-white"
              >
                <option>All Categories</option>
                <option>Soccer</option>
                <option>Tennis</option>
                <option>Badminton</option>
                <option>Basketball</option>
                <option>Athletic Kits</option>
                <option>Athletic Socks</option>
                <option>Shin Guards</option>
                <option>Sports Bag</option>
                <option>Water Bottle</option>
                <option>Cap</option>
                <option>Apparel</option>
                <option>Accessories</option>
              </select>

            </div>

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[#111827]">

                <thead className="bg-[#E5E9EF]">
                  <tr>
                    <th className="p-3 text-left">Image</th>
                    <th className="p-3 text-left">Product Name</th>
                    <th className="p-3 text-left">Category</th>
                    <th className="p-3 text-left">Price</th>
                    <th className="p-3 text-left">Stock</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((item) => (
                    <tr
                      key={item._id}
                      className="border-b border-[#D8DDE5]"
                    >

                      <td className="p-3 text-2xl">
                        {categoryIcon[item.category] || "📦"}
                      </td>

                      <td className="p-3">
                        {item.productname}
                      </td>

                      <td className="p-3">
                        {item.category}
                      </td>

                      <td className="p-3">
                        €{item.price}
                      </td>

                      <td className="p-3">
                        {item.stock}
                      </td>

                      <td className="p-3">
                        <div className="flex gap-2 justify-center">

                          <button
                            type="button"
                            onClick={() => edithandling(item)}
                            className="bg-[#1762C5] text-white px-3 py-2 rounded-lg"
                            title="Edit product"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteProduct(item._id)}
                            className="bg-[#D12F32] text-white px-3 py-2 rounded-lg"
                            title="Delete product"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

              {filteredProducts.length === 0 && (
                <p className="text-center text-gray-500 p-5">
                  No products found.
                </p>
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sports;
