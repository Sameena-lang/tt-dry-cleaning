import { lazy, Suspense } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const PriceList = lazy(() => import("./pages/PriceList"));
const LaundryServicePorur = lazy(() => import("./pages/LaundryServicePorur"));
const DryCleaningPorur = lazy(() => import("./pages/DryCleaningPorur"));

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/price-list" element={<PriceList />} />
            <Route path="/laundry-service-porur" element={<LaundryServicePorur />} />
            <Route path="/dry-cleaning-porur" element={<DryCleaningPorur />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LazyMotion>
  );
}
