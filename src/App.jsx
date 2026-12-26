import { Route, Routes } from "react-router"
import Navbar from "./components/common/Navbar"
import Footer from "./components/common/Footer"
import Home from "./pages/Home"

function App() {
    return (
        <div className="flex min-h-screen gap-10">
            <Navbar />
            
            <div className="flex flex-1 flex-col">
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </div>
    )
}

export default App