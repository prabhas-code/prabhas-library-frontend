import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Provider, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import store from "./redux/store";
import Layout from "./pages/Layout";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./routes/ProtectedRoute";
import Loader from "./components/ui/Loader.jsx";
import ErrorBoundary from "./components/ui/ErrorBoundary.jsx";

// Lazy-loaded pages for lean initial bundle
const Home = lazy(() => import("./pages/Home/Home.jsx"));
const BookDetails = lazy(() => import("./pages/Books/BookDetails"));
const Borrowed = lazy(() => import("./pages/Books/Borrowed"));
const Returned = lazy(() => import("./pages/Books/Returned"));
const Borrow = lazy(() => import("./pages/Books/Borrow"));
const Return = lazy(() => import("./pages/Books/Return"));
const SearchResults = lazy(() => import("./components/search/SearchResults.jsx"));

const Register = lazy(() => import("./pages/Auth/Register"));
const Login = lazy(() => import("./pages/Auth/Login"));
const ForgotPassword = lazy(() => import("./pages/Auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/Auth/ResetPassword"));

const AuthorLayout = lazy(() => import("./pages/Author/AuthorLayout"));
const AuthorDashBoard = lazy(() => import("./pages/Author/AuthorDashboard"));
const AddBook = lazy(() => import("./pages/Author/AddBook"));
const UpdateBook = lazy(() => import("./pages/Author/UpdateBook"));
const AuthorBooks = lazy(() => import("./pages/Author/AuthorBooks"));
const MySales = lazy(() => import("./pages/Author/MySales"));

const DashBoard = lazy(() => import("./pages/User/DashBoard"));
const MyPurchases = lazy(() => import("./pages/User/MyPurchases"));
const Profile = lazy(() => import("./pages/User/Profile"));

const About = lazy(() => import("./pages/Static/About"));
const Contact = lazy(() => import("./pages/Static/Contact"));
const NotFound = lazy(() => import("./pages/Static/NotFound"));
const ChatBot = lazy(() => import("./pages/Chat/ChatBot.jsx"));

function AppRoutes() {
  const user = useSelector((state) => state.auth.user);

  // AUTHOR ROUTES
  if (user?.role === "author") {
    return (
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <AuthorLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/author-dashboard" element={<AuthorDashBoard />} />
          <Route path="/createbook" element={<AddBook />} />
          <Route path="/updatebook/:id" element={<UpdateBook />} />
          <Route path="/mybooks" element={<AuthorBooks />} />
          <Route path="/mysales" element={<MySales />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/author-dashboard" replace />} />
      </Routes>
    );
  }

  // READER & PUBLIC ROUTES
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/searchbooks" element={<SearchResults />} />

        <Route
          path="/book/:id"
          element={
            <ProtectedRoute>
              <BookDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashBoard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/borrow"
          element={
            <ProtectedRoute>
              <Borrow />
            </ProtectedRoute>
          }
        />
        <Route
          path="/borrowed"
          element={
            <ProtectedRoute>
              <Borrowed />
            </ProtectedRoute>
          }
        />
        <Route
          path="/return"
          element={
            <ProtectedRoute>
              <Return />
            </ProtectedRoute>
          }
        />
        <Route
          path="/returned"
          element={
            <ProtectedRoute>
              <Returned />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chatbot"
          element={
            <ProtectedRoute>
              <ChatBot />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mypurchases"
          element={
            <ProtectedRoute>
              <MyPurchases />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function AppContent() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <ErrorBoundary>
          <Suspense fallback={<Loader />}>
            <AppRoutes />
          </Suspense>
        </ErrorBoundary>
      </BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={2800}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        draggable
        pauseOnHover
        theme="dark"
        limit={3}
        toastStyle={{
          background: "#14181F",
          color: "#F8FAFC",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
        progressStyle={{
          background: "linear-gradient(to right, #6366F1, #FBBF24)",
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
