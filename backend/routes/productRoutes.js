import express from "express";

import{
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js";

const router= express.Router();

//CREATE
router.post("/",createProduct);

//GETALL
router.get("/",getProducts);

//GETBYID
router.get("/:id",getProductById);

//GETBYIDAND UPDATE
router.put("/:id",updateProduct);

router.delete("/:id",deleteProduct);

export default router;
