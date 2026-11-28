// ==========================================
// WealthOS Main App
// सबै Page को Routing यहीँ हुन्छ
// ==========================================
// Protected Route
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";


// React Router
import { Routes, Route } from "react-router-dom";
// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Finance from "./pages/Finance";
import Documents from "./pages/Documents";
import Tools from "./pages/Tools";
import Notice from "./pages/Notice";
import Me from "./pages/Me";
import Friends from "./pages/Friends";

// ==========================================
// Main App Component
// ==========================================
function App() {

    return (

   

            <Routes>

                {/* Public Pages */}

                <Route
                    path="/"
                    element={<Landing />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

                {/* App Pages */}

                <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/finance"
                    element={
                        <ProtectedRoute>
                            <Finance />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/documents"
                    element={
                        <ProtectedRoute>
                            <Documents />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/tools"
                    element={
                        <ProtectedRoute>
                            <Tools />
                        </ProtectedRoute>
                    }       
                />  

                <Route
                    path="/notice"
                    element={
                        <ProtectedRoute>
                            <Notice />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/me"
                    element={
                        <ProtectedRoute>
                            <Me />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/friends"
                    element={
                        <ProtectedRoute>
                            <Friends />
                        </ProtectedRoute>
                    }
                />

            </Routes>

    

    );

}

export default App