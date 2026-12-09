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

  
}