import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <MainLayout>
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-24 h-24 text-muted-foreground/30 mx-auto mb-6" />
          <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
          <p className="text-2xl font-semibold text-foreground mb-3">Page Not Found</p>
          <p className="text-muted-foreground mb-8">
            Sorry, we couldn't find the page you're looking for. Please check the URL or go back to home.
          </p>
          <Link to="/">
            <Button className="bg-primary hover:bg-primary/90">Return to Home</Button>
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFound;
