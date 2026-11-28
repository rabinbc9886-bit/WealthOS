// ==========================================
// Protected Route
// Login नभएको User लाई Landing Page मा पठाउँछ
// ==========================================

import { Navigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function ProtectedRoute({ children }) {

    const { currentUser } = useAuth();

    // Login छैन भने Landing Page
    if (!currentUser) {

        return <Navigate to="/" replace />;

    }

    // Login छ भने Page देखाउने
    return children;

}

export default ProtectedRoute;