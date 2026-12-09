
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
    createProduct(product:modelProduct):modelProduct{


        if(!product.name){
            throw new Error("Product name is required");
        }
        if(product.price <= 0){
            throw new Error("Product price must be greater than 0");
        }
        if(product.stock < 0){
            throw new Error("Product stock must be greater than or equal to 0");
        }
        this.productsRepository.createProduct(product);

        return product;
    }

    getProductById(id: number): modelProduct {
        const result = this.productsRepository.getProductById(id);
        if(!result){
            throw new Error(`Product with id ${id} not found`);
        }
        return result;
    }
}