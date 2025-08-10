import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import FoodPage from "./pages/FoodPage";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<FoodPage />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" richColors duration={3000} />
      </QueryClientProvider>
    </>
  );
}

export default App;
