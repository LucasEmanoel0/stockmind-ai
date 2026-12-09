
import { ProductsService } from "../services/products.service.js";
import { ProductsController } from "../controllers/products.controller.js";
import { ProductsRepository } from "../repositores/products.repository.js";
import express from "express";

const productsRepositoryInstance = new ProductsRepository();
const productsServiceInstance = new ProductsService(productsRepositoryInstance);
const productsControllerInstance = new ProductsController(productsServiceInstance);

const productsRouter = express.Router();

productsRouter.get("/", productsControllerInstance.getAllProducts);
productsRouter.post("/", productsControllerInstance.createProduct);
productsRouter.get("/:id", productsControllerInstance.getProductById);
productsRouter.put("/:id", productsControllerInstance.updateProduct);
productsRouter.delete("/:id", productsControllerInstance.deleteProduct);
export default productsRouter;