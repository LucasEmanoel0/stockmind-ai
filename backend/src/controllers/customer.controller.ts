import type { Request, Response } from "express";
import type { CustomerService } from "../services/customers.service.js";


export class CustomerController{
    private customerservices:CustomerService

    constructor(custumerReceveid:CustomerService){
        this.customerservices = custumerReceveid
    }

    getAllCustomer = (req:Request,res:Response) => {
        let result = this.customerservices.getAllCustomer()
        res.status(200).json(result)
    }
}