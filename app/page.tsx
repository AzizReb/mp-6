import { auth } from "@/auth";
import SignInCard from "./components/SignInCard";
import ProfileCard from "./components/ProfileCard";

export default async function Home() {
  const session = await auth();

  if (!session?.user) {
    return <SignInCard />;
  }

  return <ProfileCard user={session.user} />;
}