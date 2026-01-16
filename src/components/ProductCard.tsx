import { type Product, useCart } from "../context/CartContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart, cart } = useCart();

    // Check if item is already in cart
    const cartItem = cart.find(item => item.id === product.id);
    const quantity = cartItem?.quantity || 0;

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Card className="h-full flex flex-col hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="aspect-square relative overflow-hidden rounded-t-lg bg-gray-100">
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-contain mix-blend-multiply p-4 group-hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                No Image
                            </div>
                        )}
                    </div>

                    <CardHeader className="p-4">
                        <CardTitle className="text-lg line-clamp-1 group-hover:text-primary transition-colors" title={product.title}>
                            {product.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 mt-1 min-h-[2.5em]">
                            {product.description}
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="p-4 pt-0 mt-auto">
                        <p className="text-xl font-bold text-primary">
                            ${product.price?.toFixed(2)}
                        </p>
                    </CardContent>

                    <CardFooter className="p-4 pt-0">
                        <Button
                            className="w-full z-10 relative"
                            onClick={(e) => {
                                e.stopPropagation();
                                addToCart(product);
                            }}
                            variant={quantity > 0 ? "secondary" : "default"}
                        >
                            {quantity > 0 ? `In Cart (${quantity})` : "Add to Cart"}
                        </Button>
                    </CardFooter>
                </Card>
            </DialogTrigger>

            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{product.title}</DialogTitle>
                    <DialogDescription>ID: {product.id}</DialogDescription>
                </DialogHeader>

                <div className="grid md:grid-cols-2 gap-8 mt-4">
                    <div className="bg-gray-50 rounded-lg p-8 flex items-center justify-center">
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.title}
                                className="max-h-[300px] object-contain mix-blend-multiply"
                            />
                        ) : (
                            <div className="text-gray-400">No Image</div>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div>
                            <p className="text-2xl font-bold text-primary mb-2">
                                ${product.price?.toFixed(2)}
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        <Button
                            size="lg"
                            className="w-full"
                            onClick={() => addToCart(product)}
                            variant={quantity > 0 ? "secondary" : "default"}
                        >
                            {quantity > 0 ? `In Cart (${quantity})` : "Add to Cart"}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
