// ==========================================
// WealthOS Landing Page
// User ले पहिलो पटक देख्ने Page
// ==========================================

// Components
import PublicNavbar from "../components/Navbar/PublicNavbar";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";

// ==========================================
// Landing Page
// ==========================================
function Landing() {

    return (

        <>

            {/* Public Navigation */}
            <PublicNavbar />

            {/* Hero Section */}
            <Hero />

            {/* Footer */}
            <Footer />

        </>

    );

}

export default Landing;