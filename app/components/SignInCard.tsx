"use client";
import { Card, Button } from "./styles";

export default function SignInCard() {
    return (
        <Card>
            <h1>GitHub OAuth</h1>
            <p>Sign in with GitHub to see your profile information.</p>
            <form action="/api/auth/signin" method="get">
                <Button type="submit">Sign in with GitHub</Button>
            </form>
        </Card>
    );
}