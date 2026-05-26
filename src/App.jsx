import {BrowserRouter as Router, Route, Routes} from "react-router-dom"

import NavMenus from "./navmenus"
import AdminPanel from "./AdminPanel"
import ModelDetails from "./ModelDetails"

function App() {
  return (
    <Router>
      <NavMenus />

      <div className="container py-5">
        <Routes>
          <Route path="/" element={
            <div className="text-center">
              <div className="card shadow-sm border-0 p-4">
                <div className="card-body">
                  <h1 className="display-5 fw-bold">Welcome to the SCP Database</h1>
                  <p className="lead mb-0">Use the links above to explore SCP entries or manage records in the admin panel.</p>
                </div>
              </div>
            </div>
          }/>
          <Route path="/model/:id" element={<ModelDetails />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>

    </Router>
  )
}

export default App
