import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom"

import Home from "./components/home/Home";
import Moods from "./components/moods/Mood";
import Mood_test from "./components/mood_test/Mood_test";
import Why_it_matters from "./components/why_it_matters/Why_it_matters";
import Footer from "./components/footer/Footer";
import Testpage from "./components/testpage/Testpage";
import Nav from "./components/nav/Nav";
import Register from "./components/Register/Register";
import SignIn from "./components/SignIn/SignIn";
import QuestionTest from "./components/QuestionTest/QuestionTest";
import Result from "./components/Result/Result";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import ForgotPassword from "./components/forgotpass/ForgotPassword ";
import UserDashboard from "./components/UserDashboard/UserDashboard";
// مكون داخلي للتحكم في المنطق الذي يعتمد على الرابط الحالي (URL)
const LayoutWrapper = () => {
  const location = useLocation();

const hideNavOn = ["/Register", "/SignIn", "/register", "/signin", "/dashboard", "/questiontest" , "/result" , "/test" ];
  const shouldHideNav = hideNavOn.includes(location.pathname);
  useEffect(() => {
    AOS.init({
      duration: 1000, // مدة الحركة (ثانية واحدة)
      once: true, // تظهر الحركة مرة واحدة فقط عند التمرير الأول
    });
  }, []);
  return (
    <>
      {/* يظهر الـ Nav فقط إذا لم نكن في صفحات التسجيل/الدخول */}
      {!shouldHideNav && <Nav />}

      <Routes>
        {/* الصفحة الرئيسية: عرض الأقسام التعريفية فقط */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Moods />
              <Mood_test />
              <Why_it_matters />
              <Footer />
            </>
          }
        />
        {/* المسارات المستقلة */}
        <Route path="/test" element={<Testpage />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="//Moods" element={<Moods />} />
        <Route path="/Contact" element={<Footer />} />
        <Route path="/About" element={<Why_it_matters />} />
        <Route path="/questiontest" element={<QuestionTest />} />
        <Route path="/result" element={<Result />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />{" "}
        {/* صفحة جديدة */}
        <Route path="/dashboard" element={<UserDashboard />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <LayoutWrapper />
    </Router>
  );
}

export default App;
