import type {modelProduct} from "../models/product.model.js";

export class ProductsRepository {
    private products: modelProduct[] = [{ id: 1, name: "Product 1", price: 100, stock: 10, category: "GPU" },{ id: 2, name: "Product 2", price: 200, stock: 5, category: "CPU" },{ id: 3, name: "Product 3", price: 300, stock: 2, category: "Motherboard" }];

    getAllProducts(): modelProduct[] {
        return this.products;
    }

    createProduct(product: modelProduct): modelProduct{
        this.products.push(product);
        return product;
    }

    getProductById(id: number) : modelProduct | undefined {
    
        return this.products.find(product=> product.id === id);


    }
    updateProduct(id: number, updatedProduct: modelProduct): modelProduct | undefined {
        const index = this.products.findIndex(product => product.id === id);
        if (index !== -1) {
            this.products[index] = { ...this.products[index], ...updatedProduct };
            this.products[index].id = id;
            return this.products[index];
        }
        return undefined;
    }

    deleteProduct(id: number): boolean {
        const index = this.products.findIndex(product => product.id === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            return true;
        }
        return false;
    }
}
