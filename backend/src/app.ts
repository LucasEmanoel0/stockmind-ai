import express from "express";
import healthRouter from "./routes/health.routes.js";
import productsRouter from "./routes/products.routes.js";
import { routercustomer } from "./routes/customer.routes.js";

const app = express();

app.use(express.json());

app.use("/health", healthRouter)
app.use("/products",productsRouter)
app.use("/customers",routercustomer)


export default app;
