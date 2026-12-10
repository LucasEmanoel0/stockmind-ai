import type { CustomerRepository } from "../repositores/customer.repository.js";


export class CustomerService{
    private customerrepository:CustomerRepository

    constructor(customerReceveid:CustomerRepository){
        this.customerrepository = customerReceveid
    }

    getAllCustomer(){
        return this.customerrepository.getAllCustomers()
    }
}