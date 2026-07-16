import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from "./pages/Home/Home"
import RitualsPage from "./pages/Rituals/Rituals"
import SanctuaryPage from "./pages/Sanctuary/Sanctuary"
import JournalPage from "./pages/Journal/Journal"
import ConnectPage from "./pages/Connect/Connect"
import TheInnovationHubPage from "./pages/TheInnovationHub/TheInnovationHub"
import CuratedCollectionsPage from "./pages/CuratedCollections/CuratedCollections"
import ShopPage from "./pages/Shop/Shop"
import CartPage from "./pages/Cart/Cart"
import CheckoutPage from "./pages/Checkout/Checkout"
import SinglePostTemplatePage from "./templates/SinglePostTemplate/SinglePostTemplate"
import SingleProductTemplatePage from "./templates/SingleProductTemplate/SingleProductTemplate"
import ArchiveProductTemplatePage from "./templates/ArchiveProductTemplate/ArchiveProductTemplate"

function AppRoutes() {
    const location = useLocation();

    return (

            <Routes key={location.pathname} >
            <Route path="/" element={<HomePage />} />
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/rituals" element={<RitualsPage />} />
            <Route path="/sanctuary" element={<SanctuaryPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/connect" element={<ConnectPage />} />
            <Route path="/TheInnovationHubPage" element={<TheInnovationHubPage />} />
            <Route path="/CuratedCollectionsPage" element={<CuratedCollectionsPage />} />
            <Route path="/ShopPage" element={<ShopPage />} />
            <Route path="/CartPage" element={<CartPage />} />
            <Route path="/CheckoutPage" element={<CheckoutPage />} />
            <Route path="/post/post/:post_id" element={<SinglePostTemplatePage />} />
            <Route path="/post/product/:post_id" element={<SingleProductTemplatePage />} />
            <Route path="/term/product_cat/:term_id" element={<ArchiveProductTemplatePage />} />
            <Route path="/term/product_tag/:term_id" element={<ArchiveProductTemplatePage />} />
            </Routes>
            
    );
}

function App() {
    return (
        <Router>
            <div className="app">
                <AppRoutes />
            </div>
        </Router>
    );
}

export default App;