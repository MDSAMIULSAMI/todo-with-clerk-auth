import { SignedIn, SignedOut } from "@clerk/clerk-react";
import Navigation from "./components/Navigation";
import LandingPage from "./components/LandingPage";
import TodoApp from "./components/TodoApp";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <SignedOut>
        <LandingPage />
      </SignedOut>
      <SignedIn>
        <TodoApp />
      </SignedIn>
    </div>
  );
}
