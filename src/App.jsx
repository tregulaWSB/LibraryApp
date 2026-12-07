import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./features/auth/LoginPage";
import RegisterPage from "./features/auth/RegisterPage";
import CatalogPage from "./features/catalog/CatalogPage";
import BookDetailsPage from "./features/catalog/BookDetailsPage";
import ReaderPanelPage from "./features/reader/ReaderPanelPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/books/:bookId" element={<BookDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/panel"
          element={
            <ProtectedRoute>
              <ReaderPanelPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}
