
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../components/ui/card";

// Dummy blog data
const FEATURED_POSTS = [
    {
        id: 1,
        title: "Getting Started with React Router",
        content: "Learn how to setup routing in your React application quickly.",
        date: "Jan 12, 2026",
    },
    {
        id: 2,
        title: "Why Tailwind CSS is Awesome",
        content: "Utility-first CSS framework that speeds up development.",
        date: "Jan 13, 2026",
    },
    {
        id: 3,
        title: "Mastering ShadCN UI",
        content: "Beautifully designed components that you can copy and paste.",
        date: "Jan 14, 2026",
    },
];

const Home = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <section className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
                    Welcome to My Blog
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                    Exploring the world of frontend development, one component at a time.
                </p>
                <Button asChild size="lg">
                    <Link to="/posts">Browse All Posts</Link>
                </Button>
            </section>


            <section>
                <h2 className="text-3xl font-bold mb-6">Featured Posts</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURED_POSTS.map((post) => (
                        <Card key={post.id} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <CardTitle>{post.title}</CardTitle>
                                <CardDescription>{post.date}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p>{post.content}</p>
                            </CardContent>
                            <CardFooter>
                                <Button asChild variant="ghost" className="w-full">
                                    <Link to={`/posts/${post.id}`}>Read More →</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;