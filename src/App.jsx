 import { Routes, Route } from 'react-router-dom'; 
 import { Container } from 'react-bootstrap';
 import Lista from './pages/Lista' 
 import Extra from './pages/Extra' 
 import Detalhe from './pages/Detalhe' 
 import Sobre from './pages/Sobre'
 import NavbarExample from './Components/Navbar';

 function App() {
   return (
     <> <NavbarExample/> 
     <Container> 
      <Routes> 
        <Route path='/' element={<Lista/>}/>
         <Route path='/Detalhe' element={<Detalhe/>}/> 
         <Route path='/Extra' element={<Extra/>}/> 
         <Route path='/Sobre' element={<Sobre/>}/>
  
          </Routes> 
          </Container> 
          </> 
          ) }
      
          export default App;