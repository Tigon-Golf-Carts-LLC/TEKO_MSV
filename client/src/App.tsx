import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import TermsConditions from "@/pages/policies/TermsConditions";
import ReturnPolicy from "@/pages/policies/ReturnPolicy";
import PrivacyPolicy from "@/pages/policies/PrivacyPolicy";
import DeliveryPolicy from "@/pages/service-policies/DeliveryPolicy";
import RentalPolicy from "@/pages/service-policies/RentalPolicy";
import StoragePolicy from "@/pages/service-policies/StoragePolicy";
import PublishingPolicy from "@/pages/content-policies/PublishingPolicy";
import FeedbackPolicy from "@/pages/content-policies/FeedbackPolicy";
import CorrectionsPolicy from "@/pages/content-policies/CorrectionsPolicy";
import DiversityPolicy from "@/pages/work-policies/DiversityPolicy";
import EthicsPolicy from "@/pages/work-policies/EthicsPolicy";
import StaffingReport from "@/pages/work-policies/StaffingReport";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/policies/terms-conditions" component={TermsConditions} />
        <Route path="/policies/return-policy" component={ReturnPolicy} />
        <Route path="/policies/privacy-policy" component={PrivacyPolicy} />
        <Route path="/service-policies/delivery-policy" component={DeliveryPolicy} />
        <Route path="/service-policies/rental-policy" component={RentalPolicy} />
        <Route path="/service-policies/storage-policy" component={StoragePolicy} />
        <Route path="/content-policies/publishing-policy" component={PublishingPolicy} />
        <Route path="/content-policies/feedback-policy" component={FeedbackPolicy} />
        <Route path="/content-policies/corrections-policy" component={CorrectionsPolicy} />
        <Route path="/work-policies/diversity-policy" component={DiversityPolicy} />
        <Route path="/work-policies/ethics-policy" component={EthicsPolicy} />
        <Route path="/work-policies/staffing-report" component={StaffingReport} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
