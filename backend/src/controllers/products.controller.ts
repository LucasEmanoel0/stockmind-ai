import type { Request, Response } from "express";
import type { ProductsService } from "../services/products.service.js";
import { ValidationError } from "../errors/validation.error.js";
import { NotFoundError } from "../errors/not-found.error.js";


export class ProductsController{
    private productsService : ProductsService;

    constructor(serviceReceived: ProductsService){
        this.productsService = serviceReceived;
    }

    getAllProducts = (req: Request, res: Response) => {
        const products = this.productsService.getAllProducts();
        res.status(200).json(products);
    }

    createProduct = (req: Request, res: Response) => {
        const productData = req.body;
       try {
            const newProduct = this.productsService.createProduct(productData);
            res.status(201).json(newProduct);
        } catch (error) {
            if (error instanceof ValidationError) {
                res.status(400).json({ error: error.message });
            } else if (error instanceof NotFoundError) {
                res.status(404).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }

    getProductById = (req: Request, res: Response) => {
        const productId = Number(req.params.id);

        if(Number.isInteger(productId) === false || productId <= 0) {
            res.status(400).json({ error: "Invalid product ID" });
            return;
        }

        try {
            const product = this.productsService.getProductById(productId);
            res.status(200).json(product);
        } catch (error) {
            if (error instanceof NotFoundError) {
                res.status(404).json({ error: error.message });
            } else if (error instanceof ValidationError) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }

    updateProduct = (req: Request, res: Response) => {
        const productId = Number(req.params.id);
        const updatedProductData = req.body;

        if( Number.isInteger(productId) === false || productId <= 0) {
            res.status(400).json({ error: "Invalid product ID" });
            return;
        }

        try {
            const updatedProduct = this.productsService.updateProduct(productId, updatedProductData);
            res.status(200).json(updatedProduct);
        } catch (error) {
            if (error instanceof NotFoundError) {
                res.status(404).json({ error: error.message });
            }else if (error instanceof ValidationError) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }

    deleteProduct = (req: Request, res: Response) => {
        const productId = Number(req.params.id);

        if(Number.isInteger(productId) === false || productId <= 0) {
            res.status(400).json({ error: "Invalid product ID" });
            return;
        }

        try {
            const result = this.productsService.deleteProduct(productId);
            res.status(200).json({ message: "Product deleted successfully" ,result: result});
        } catch (error) {
            if (error instanceof NotFoundError) {
                res.status(404).json({ error: error.message });
            } else if (error instanceof ValidationError) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }
}