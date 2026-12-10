import type { customerModel } from "../models/customer.model.js";


export class CustomerRepository{

    private customer:customerModel[] = [{
        id: 1,
        name: "Naruto Uzumaki",
        email: "naruto@example.com",
        phone: "00000000001"
    },
    {
        id: 2,
        name: "Sasuke Uchiha",
        email: "sasuke@example.com",
        phone: "00000000002"
    },
    {
        id: 3,
        name: "Sakura Haruno",
        email: "sakura@example.com",
        phone: "00000000003"
    }]


    getAllCustomers(){
        return this.customer
    }
}