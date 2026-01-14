
import { useParams, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

const PostDetail = () => {
    const { id } = useParams();

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Button asChild variant="outline">
                    <Link to="/posts">← Back to Posts</Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Post Detail: #{id}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-lg text-muted-foreground">
                        This is a dynamic route. The ID fetched from the URL is <strong>{id}</strong>.
                    </p>
                    <div className="p-4 bg-muted rounded-md italic">
                        "Content loaded for Post ID: {id}"
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default PostDetail;