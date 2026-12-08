import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Redirect({ to }: { to: string }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setLocation(to);
  }, [setLocation, to]);

  return <div className="min-h-screen bg-background" aria-busy="true" />;
}
