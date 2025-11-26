import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import MainSection from './components/MainSection';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import About from './components/About';
import Contact from './components/Contact';

import Login from './components/Login';
import Signup from './components/Signup';
import { ToastContainer} from "react-toastify"
import Service from './components/Service';
import About3 from './components/About3';
import Service2 from './components/Service2';
import Testimonial from './components/Testimonial';
import RecentPost from './components/RecentPost';
import CallToAction from './components/CallToAction';
import Blog from './components/Blog';

function App() {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
    });
  }, []);
  return (
   <>
   <Routes>
    <Route path='/' element={<Layout/>}>
    <Route path='/' element={<MainSection/>}></Route>
    <Route path='/About' element={<About/>}></Route>
    <Route path='/About3' element={<About3/>}></Route>
    <Route path='/Service' element={<Service/>}></Route>
    <Route path='/Service2' element={<Service2/>}></Route>
    <Route path='/Blog' element={<Blog/>}></Route>
    <Route path='/Testimonial' element={<Testimonial/>}></Route>
    <Route path='/RecentPost' element={<RecentPost/>}></Route>
    <Route path='/CallToAction' element={<CallToAction/>}></Route>
    <Route path='/Contact' element={<Contact/>}></Route>
    <Route path='/Login' element={<Login/>}></Route>
    <Route path='/Signup' element={<Signup/>}></Route>
    </Route>
   </Routes>
   <ToastContainer/>
   </>
  );
}

export default App;
