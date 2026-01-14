import { useState } from "react";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();

        if (username == "admin" && password == "admin") {
            login("token_abc")
            navigate("/products")

        } else {
            setErrorMsg("Invalid username or password")
        }

    }



    return (
        <div className="flex justify-center items-center mt-10">
            <form onSubmit={handleLogin} className="w-full max-w-sm p-6 rounded shadow space-y-4 bg-white dark:bg-zinc-900">
                <h1 className="text-2xl font-bold mb-4">Login</h1>
                <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="text"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {errorMsg && (
                    <p className="text-red-500">{errorMsg}</p>
                )}
                <Button type="submit" className="w-full">Login</Button>
            </form>
        </div>
    )

}