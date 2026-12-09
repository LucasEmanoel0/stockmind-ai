import type { Request, Response } from "express";
import type { ProductsService } from "../services/products.service.js";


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
            res.status(400).json({ error: (error as Error).message });
        }
    }

    getProductById = (req: Request, res: Response) => {
        const productId = Number(req.params.id);
        if(isNaN(productId) || productId < 0) {
            res.status(400).json({ error: "Invalid product ID" });
            return;
        }

        try {
            const product = this.productsService.getProductById(productId);
            res.status(200).json(product);
        } catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    }
}