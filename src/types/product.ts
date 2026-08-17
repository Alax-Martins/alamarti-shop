export interface Product {
    rating: {
        rate: number;
        count: number;
    };

    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

