import {useEffect, useState} from "react";
import ProductCard from "../components/productCard";
import { getProducts } from "../services/productService";

function Products(){
    //product data
    const [products, setProducts]=useState([]);

    //Loading and error status
    const [Loading,setLoading]=useState(true);
    const [Error,setError]=useState();

    //Search and filter states
    const [searchInput,setSearchInput]=useState("");
    const [search, setSearch]=useState("");
    const [category, setCategory]=useState("");
    const [minPrice, setMinPrice]=useState("");
    const [maxPrice, setMaxPrice]=useState("");
    const [sort,setSort]=useState("newest");

    //Pagination states
    const [page,setPage]=useState(1);
    const [totalPages,setTotalPages]=useState(1);

    //Fetch products whenever filters change
    useEffect(()=>{
        const fetchProducts=async()=>{
            try{
                setLoading(true);
                setError("");

                const params={
                    search,category,minPrice,maxPrice,sort,page,limit:8
                };

                const data=await getProducts(params);

                setProducts(data.products);
                setTotalPages(data.totalPages);

            }catch(err){
                console.error(err);
                setError(
                    err.response?.data?.message || "unable to load products"
                );
            }finally{
                setLoading(false);
            }
        };
        fetchProducts();

    },[search,category,minPrice,maxPrice,sort,page]);

    //Handle search
    const handleSearch=(e)=>{
        e.preventDefault();
        setPage(1);
        setSearch(searchInput.trim());

    };

    //Handle filter reset

    const resetFilters=()=>{
        setSearchInput("");
        setSearch("");
        setCategory("");
        setMinPrice("");
        setMaxPrice("");
        setSort("newest");
        setPage(1);

    }

    return(
        <div className="container mt-4">
            <h2 className="fw-bold mb-4">Shop All Products</h2>
            {/*search Bar*/}
            
            <form
                onSubmit={handleSearch}
                className="d-flex gap-2 mb-4"
            >
                <input
                    type="text"
                    className="from-control"
                    placeholder="search products..."
                    value={searchInput}
                    onChange={(e)=>
                        setSearchInput(e.target.value)
                    }
                />

                <button className="btn btn-dark">
                    Search
                </button>

            </form>

            {/* Filters */}

            <div className="row g-3 mb-4">

                <div className="col-md-3">

                    <label className="form-label">
                        Category
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. Electronics"
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                            setPage(1);
                        }}
                    />

                </div>


                <div className="col-md-2">

                    <label className="form-label">
                        Minimum Price
                    </label>

                    <input
                        type="number"
                        min="0"
                        className="form-control"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => {
                            setMinPrice(e.target.value);
                            setPage(1);
                        }}
                    />

                </div>


                <div className="col-md-2">

                    <label className="form-label">
                        Maximum Price
                    </label>

                    <input
                        type="number"
                        min="0"
                        className="form-control"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => {
                            setMaxPrice(e.target.value);
                            setPage(1);
                        }}
                    />

                </div>


                <div className="col-md-3">

                    <label className="form-label">
                        Sort Products
                    </label>

                    <select
                        className="form-select"
                        value={sort}
                        onChange={(e) => {
                            setSort(e.target.value);
                            setPage(1);
                        }}
                    >

                        <option value="newest">
                            Newest First
                        </option>

                        <option value="oldest">
                            Oldest First
                        </option>

                        <option value="price_asc">
                            Price: Low to High
                        </option>

                        <option value="price_desc">
                            Price: High to Low
                        </option>

                        <option value="name_asc">
                            Name: A to Z
                        </option>

                        <option value="name_desc">
                            Name: Z to A
                        </option>

                    </select>

                </div>


                <div className="col-md-2 d-flex align-items-end">

                    <button
                        className="btn btn-outline-secondary w-100"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>

                </div>

            </div>


            {/* Product Listing */}

            {Loading ? (

                <div className="text-center py-5">
                    <div className="spinner-border"></div>
                    <p className="mt-2">Loading products...</p>
                </div>

            ) : Error ? (

                <div className="alert alert-danger">
                    {Error}
                </div>

            ) : products.length === 0 ? (

                <div className="text-center py-5">
                    <h4>No products found</h4>
                    <p>Try changing your search or filters.</p>
                </div>

            ) : (

                <div className="row g-4">

                    {products.map((product) => (

                        <div
                            className="col-12 col-sm-6 col-lg-3"
                            key={product._id}
                        >

                            <ProductCard product={product} />

                        </div>

                    ))}

                </div>

            )}

            {/*Pagination*/}

            {!Loading && !Error && products.length > 0 && (
                <div className="d-flex justify-content-center align-items-center gap-3 my-5">
                    <button
                        className="btn btn-outline-dark"
                        disabled={page <= 1}
                        onClick={()=>setPage(page-1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {page} of {totalPages}
                    </span>

                    <button
                        className ="btn btn-outlinr-dark"
                        disabled={page >= totalPages}
                        onClick={()=>setPage(page +1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default Products;