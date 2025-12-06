// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import PrivateRoute from './comp/PrivateRoute';
// import Login from './comp/login';
// import Signup from './comp/SignUp';
// import Dashboard from './comp/home';

// function App() {
//   return (
//     <>
//     <Routes>
//       <AuthProvider>
        
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route
//             path="/home"
//             element={
//               <PrivateRoute>
//                 <Dashboard />
//               </PrivateRoute>
//             }
//           />
//           <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
//       </AuthProvider>
//     </Routes>
//             </>
//   );
// }

// export default App;















import { Routes, Route, Navigate, Router } from 'react-router-dom'
import Login from './comp/login';
import Signup from './comp/SignUp';
import Home from './comp/home';


function App() {
  return (
    <div>

    
      
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home/>} />
         
         
        </Routes>
      
  
    </div>
  );
}

export default App;
