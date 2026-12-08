

export type modelProduct = {
    id: number;
    name: string;
    description?: string;
    price: number;
    stock: number;
    category: Category;
}


export type Category = "GPU" | "CPU" | "Motherboard" | "RAM" | "Storage" | "PSU" | "Case" | "Cooling" | "Monitor" | "Keyboard" | "Mouse" | "Headset" | "Other";