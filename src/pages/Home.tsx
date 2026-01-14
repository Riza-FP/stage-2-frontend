
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

const Home = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <section className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
                    Welcome to the Store
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                    Exploring the world of frontend development, one component at a time.
                </p>
                <Button asChild size="lg">
                    <Link to="/products">Browse All Products</Link>
                </Button>
            </section>
        </div>
    );
};

export default Home;