import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import CallApis from './components/CallApis';
import ParentComponent from './components/ParentComponent';
import AddBook from './components/AddBook';
import Navbar from './components/Navbar';
import Home from './pages/Home'
import { Route, Router, Routes } from 'react-router-dom';
import Courses from './components/Courses';
import CourseDetails from './components/CourseDetails';
import Cart from './components/Cart';
import Checkout from './components/Checkout';



function App() {
  return (
    <div>
      <Navbar ></Navbar>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/CallApis' element={<CallApis/>}></Route>
        <Route path='/AddBook' element={<AddBook/>}></Route>
        <Route path="/Courses" element={<Courses />} />
        <Route path="/Course/:id" element={<CourseDetails />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Checkout" element={<Checkout />} />
      </Routes>

      {/* <Home></Home> */}
      {/* <CallApis></CallApis> */}
      {/* <ParentComponent></ParentComponent> */}
      {/* <AddBook></AddBook> */}
    </div>
  );
}

export default App;
