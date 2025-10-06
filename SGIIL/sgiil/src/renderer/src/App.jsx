import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Authentication/Pages/Login/Login";
import Register from './Authentication/Pages/Register/Register'
import Dashboard from "./Dashboard/Home/Dashboard";
import Summary from "./Dashboard/Summary/Summary";
import Assignaments from './Dashboard/Assignaments/Assignaments'
import Loans from "./Dashboard/Loans/Loans";
import Inventory from "./Dashboard/Inventory/Inventory";
import ProtectedRoute from './Protected';
import Documents from "./Dashboard/Documents/Documents";
import Help from "./Dashboard/Help/Help";
import Configuration from "./Dashboard/Configuration/Configuration";

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/registrarse" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<Dashboard />}>
              <Route path="summary" element={<Summary />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="assignaments" element={<Assignaments />} />
              <Route path="loans" element={<Loans />} />
              <Route path="documents" element={<Documents />} />
              <Route path="help" element={<Help />} />
              <Route path="config" element={<Configuration />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App

