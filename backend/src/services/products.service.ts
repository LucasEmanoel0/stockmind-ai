
import type { modelProduct } from "../models/product.model.js";
import type { ProductsRepository } from "../repositores/products.repository.js";
import { ValidationError } from "../errors/validation.error.js";
import { NotFoundError } from "../errors/not-found.error.js";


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
            throw new ValidationError("Product name is required");
        }
        if(product.price <= 0){
            throw new ValidationError("Product price must be greater than 0");
        }
        if(product.stock < 0){
            throw new ValidationError("Product stock must be greater than or equal to 0");
        }
        this.productsRepository.createProduct(product);

        return product;
    }

    getProductById(id: number): modelProduct {
        const result = this.productsRepository.getProductById(id);
        if(!result){
            throw new NotFoundError(`Product with id ${id} not found`);
        }
        return result;
    }
    updateProduct(id: number, updatedProduct: modelProduct): modelProduct {
        
        if(!updatedProduct.name){
            throw new ValidationError("Product name is required");
        }
        if(updatedProduct.price <= 0){
            throw new ValidationError("Product price must be greater than 0");
        }
        if(updatedProduct.stock < 0){
            throw new ValidationError("Product stock must be greater than or equal to 0");
        }
        const result = this.productsRepository.updateProduct(id, updatedProduct);
        if(!result){
            throw new NotFoundError(`Product with id ${id} not found`);
        }
        return result;
    }
    deleteProduct(id: number): boolean {
        const result = this.productsRepository.deleteProduct(id);
        if(!result){
            throw new NotFoundError(`Product with id ${id} not found`);
        }
        return result;
}
}