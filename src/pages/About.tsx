
const About = () => {
    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-6">About Me</h1>

            <div className="prose lg:prose-xl dark:prose-invert">
                <p className="text-lg text-muted-foreground mb-4">
                    Hi! I'm a frontend developer passionate about building clean, efficient,
                    and beautiful web applications.
                </p>

                <p className="mb-4">
                    This blog is a demonstration project for Day 2 of my learning journey.
                    It combines:
                </p>

                <ul className="list-disc list-inside space-y-2 mb-8 ml-4">
                    <li><strong>React Router</strong> for navigation</li>
                    <li><strong>Tailwind CSS</strong> for styling</li>
                    <li><strong>ShadCN UI</strong> for components</li>
                </ul>

                <p>
                    Feel free to explore the code and see how everything is stitched together!
                </p>
            </div>
        </div>
    );
};

export default About;