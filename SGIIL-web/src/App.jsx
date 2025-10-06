import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Index from './Pages/Index/Index';

import Login from './Pages/Auth/Login';
import Register from './Pages/Auth/Register';

import Main from './Pages/Home/Main';
import Configuration from './Pages/Home/Components/Configuration/Configuration';
import ProtectedRoute from './Protected';
import Materials from './Pages/Home/Components/Materials/Materials';
import Details from './Pages/Home/Components/Details/Details';

function App() {

  return (
    <Router>
      <Routes>
        {/* Ruta principal */}
        <Route path='/' element={<Index />} />

        {/* Rutas para autenticación */}
        <Route path='/iniciar-sesion' element={<Login />} />
        <Route path='/registrarse' element={<Register />} />

        {/* RUTA PROTEGIDA PARA EL MENÚ */}
        <Route element={<ProtectedRoute />}>
          <Route path='/inicio' element={<Main />}>
            <Route path='materiales' element={<Materials />} />
            <Route path='detalle' element={<Details />} />
            <Route path='mi-perfil' element={<Configuration />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
