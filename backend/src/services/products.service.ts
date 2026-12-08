
import type { modelProduct } from "../models/product.model.js";
import type { ProductsRepository } from "../repositores/products.repository.js";

export class ProductsService{
    private productsRepository: ProductsRepository;

    constructor(repositoryReceived: ProductsRepository){
        this.productsRepository = repositoryReceived;
    }

    getAllProducts(): modelProduct[] {

        return this.productsRepository.getAllProducts();

    }
}