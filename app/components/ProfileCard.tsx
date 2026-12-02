"use client";
import type { UserInfo } from "../interfaces/UserInfo";
import { Card, Button, Avatar } from "./styles";

export default function ProfileCard({ user }: { user: UserInfo }) {
    return (
        <Card>
            {user.image && <Avatar src={user.image} alt={`${user.name}'s avatar`} />}
            <h1>{user.name}</h1>
            {user.email && <p>{user.email}</p>}
            <form action="/api/auth/signout" method="get">
                <Button type="submit">Sign out</Button>
            </form>
        </Card>
    );
}