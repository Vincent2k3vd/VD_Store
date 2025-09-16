import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import routes from "./routers/router";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center text-lg font-medium">
            Đang tải...
          </div>
        }
      >
        <RouterProvider router={routes} />
      </Suspense>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
