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
}