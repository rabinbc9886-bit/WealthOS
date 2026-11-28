// ==========================================
// App Layout
// Login भएको User ले प्रयोग गर्ने Layout
// ==========================================

import AppNavbar from "../components/Navbar/AppNavbar";
import Footer from "../components/Footer/Footer";

function AppLayout({ children }) {

    return (

        <>

            <AppNavbar />

            <main>

                {children}

            </main>

            <Footer />

        </>

    );

}

export default AppLayout;