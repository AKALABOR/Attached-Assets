import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import SapBusinessOne from "@/pages/sap-business-one";
import PerehidZ1c from "@/pages/perehid-z-1c";
import Cases from "@/pages/keysy";
import Blog from "@/pages/blog";
import Contacts from "@/pages/contacts";
import Consultation from "@/pages/consultation";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sap-business-one" component={SapBusinessOne} />
      <Route path="/perehid-z-1c" component={PerehidZ1c} />
      <Route path="/keysy" component={Cases} />
      <Route path="/blog" component={Blog} />
      <Route path="/kontakty" component={Contacts} />
      <Route path="/konsultatsiya" component={Consultation} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
