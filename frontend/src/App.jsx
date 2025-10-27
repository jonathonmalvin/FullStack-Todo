import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Registration from './pages/Registration';
import Login from './pages/Login';

import ResetPassword from './pages/ResetPassword';
import ForgotPassword from './pages/ForgotPassword';
import VerifyEmail from './pages/VerifyEmail';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration/>} />
        <Route path="/login" element={<Login/>} />
        <Route path={`/verification/:token`} element={<VerifyEmail/>} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path={`/reset-password/:token`} element={<ResetPassword/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App
