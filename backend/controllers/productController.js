import Product from "../models/Product.js";

//create product
export const createProduct=async (req,res) =>{
    try{
        const product=await Product.create(req.body);

        res.status(200).json({
            success:true,
            message:"product Created Successfully",
            product
        });
    } catch (error){
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
};

export const getProducts=async(req,res)=>{
    try{
        //1. Extracting query parameters
        const {
            search,
            category,
            minPrice,
            maxPrice,
            page=1,
            limit=10,
            sort="newest"
        }=req.query;

        //2.create filter object
        const filter={};

        //3. Search product by name , description or brand
        if(search){
            const safeSearch=search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            
            filter.$or=[
                {name:{$regex:safeSearch,$options:"i"}},
                {description:{$regex:safeSearch,$options:"i"}},
                {brand:{$regex:safeSearch,$options:"i"}}
            ];
        }

        if(category){
            filter.category=category;
        }

        if(minPrice !==undefined || maxPrice !==undefined){
            filter.price={};
            if(minPrice !==undefined){
                filter.price.$gte=Number(minPrice);

            }
            if(maxPrice !==undefined){
                filter.price.$lte=Number(maxPrice);
            }
        }

        //4. validate Query Parameters
        const pageNumber=Number(page);
        const pageSize=Number(limit);
        if(
            !Number.isInteger(pageNumber) ||
            !Number.isInteger(pageSize) ||
            pageNumber < 1 ||
            pageSize <1 ||
            pageSize>100 
        ){
            return res.status(400).json({
                success:false,
                message:"Invalid query parameters"
            });
        }

        if(
            (minPrice !==undefined && (!Number.isFinite(Number(minPrice)) || Number(minPrice)<0)) ||
            (maxPrice !==undefined && (!Number.isFinite(Number(maxPrice)) || Number(maxPrice)<0))
        ){
            return res.status(400).json({
                success:false,
                message:"Invalid price parameters"
            });
        }

        if(minPrice !==undefined && maxPrice !==undefined && Number(minPrice)>Number(maxPrice)){
            return res.status(400).json({
                success:false,
                message:"minPrice cannot be greater than maxPrice"
            });
        }

        //sorting options
        const sortOptions={
            newest:{ createdAt:-1 },
            oldest:{ createdAt:1 },
            price_asc:{ price:1 },
            price_desc:{ price:-1 },
            name_asc:{ name:1 },
            name_desc:{ name:-1 }

        };

        if(!sortOptions[sort]){
            return res.status(400).json({
                success:false,
                message:"Invalid sort parameter"
            });
        }

        //5. pagination calculation
        const skip=(pageNumber-1)*pageSize;

        //6. fetch products and count matching documents
        const [products, totalProducts]=await Promise.all([
            Product.find(filter)
                .sort(sortOptions[sort])
                .skip(skip)
                .limit(pageSize),
            Product.countDocuments(filter)
        ]);

        //7.calculate total pages
        const totalPages=Math.ceil(totalProducts/pageSize);

        //8. send response
        res.status(200).json({
            success:true,
            count:products.length,
            totalProducts,
            currentPage:pageNumber,
            totalPages,
            hasNextPage:pageNumber<totalPages,
            hasPrevPage:pageNumber>1,
            products
        });


    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}


//get single product
export const getProductById= async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id);
        if(!product){
            console.log("product not found")
            return res.status(404).json({
                success:false,
                message:"product not found"
            })
        }
        res.status(200).json({
            success:true,
            product
        });
        console.log("product found")
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};
//update product
export const updateProduct=async(req,res)=>{
    try{
        const product=await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
        );
        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }
        res.status(200).json({
            stccess:true,
            message:"Product updated successfully",
            product
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
};

//delete product
export const deleteProduct=async (req,res)=>{
    try{
        const product=await Product.findByIdAndDelete(req.params.id);

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product Not Found"
            });
        }

        res.status(200).json({
            success:true,
            message:"Product deleted successfully ",
            product
        });

    } catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
