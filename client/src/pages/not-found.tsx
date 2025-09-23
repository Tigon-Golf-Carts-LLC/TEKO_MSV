import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useSEO } from '@/hooks/use-seo';

export default function NotFound() {
  useSEO({
    title: "404 Page Not Found",
    description: "The page you're looking for could not be found. Return to our main site for professional medium speed vehicle solutions. Call 1-844-844-6638.",
    keywords: "404 error, page not found, teko medium speed vehicles",
    ogImage: "/teko-logo.png"
  });

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
