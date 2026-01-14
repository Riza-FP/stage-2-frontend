
import { useEffect, useState } from "react";
import { api } from "../services/api";
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle
} from "../components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

// Define the shape of a Product
type ProductType = {
    id: number;
    title: string;
    description: string;
    image?: string; // Optional image if available
    price?: number; // Optional price if available
};

const Products = () => {
    // 1. Hooks must be INSIDE the component
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState(true);

    // 2. Data Fetching
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get("/products");
                setProducts(response.data);
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="p-8 text-center text-xl">Loading products...</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">All Products</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    // 3. Proper Dialog Structure
                    <Dialog key={product.id}>
                        <DialogTrigger asChild>
                            <Card className="cursor-pointer hover:shadow-lg transition-shadow h-full">
                                <CardHeader>
                                    <CardTitle className="line-clamp-1" title={product.title}>
                                        {product.title}
                                    </CardTitle>
                                    <CardDescription className="line-clamp-2">
                                        {product.description}
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </DialogTrigger>

                        {/* The Popup Content */}
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{product.title}</DialogTitle>
                                <DialogDescription>
                                    Product ID: {product.id}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="mt-4">
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {product.description}
                                </p>
                                {product.price && (
                                    <p className="mt-4 font-bold text-lg">
                                        Price: ${product.price}
                                    </p>
                                )}
                            </div>
                        </DialogContent>
                    </Dialog>
                ))}
            </div>
        </div>
    );
};

export default Products;