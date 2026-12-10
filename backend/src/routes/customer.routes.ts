import { Router} from "express";
import { CustomerRepository } from "../repositores/customer.repository.js";
import { CustomerController } from "../controllers/customer.controller.js";
import { CustomerService } from "../services/customers.service.js";

const customerrepository = new CustomerRepository()
const customerservice = new CustomerService(customerrepository)
const customercontroller = new CustomerController(customerservice)
const routercustomer = Router()


routercustomer.get("/",customercontroller.getAllCustomer)

export {routercustomer}