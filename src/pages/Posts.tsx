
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

const BLOG_POSTS = [
    {
        id: 1,
        title: "React Router Basics",
        description: "Navigating Single Page Apps like a pro.",
    },
    {
        id: 2,
        title: "Tailwind CSS Tips",
        description: "How to use @apply and configure theme.",
    },
    {
        id: 3,
        title: "Understanding Props",
        description: "Passing data from parent to child components.",
    },
    {
        id: 4,
        title: "State Management 101",
        description: "useState vs useReducer vs Context.",
    },
];

const Posts = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">All Blog Posts</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {BLOG_POSTS.map((post) => (
                    <Card key={post.id} className="hover:border-primary/50 transition-colors">
                        <CardHeader>
                            <CardTitle>{post.title}</CardTitle>
                            <CardDescription>Post #{post.id}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p>{post.description}</p>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link to={`/posts/${post.id}`}>Read Article</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Posts;