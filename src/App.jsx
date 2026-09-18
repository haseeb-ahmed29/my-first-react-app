// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import StyleCard from "./Components/StyleCard";
// import InfoBox from "./Components/InfoBox";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Contact from "./Pages/Contact";
// import Services from "./Pages/Services";

// function App() {
//   return (
//     <BrowserRouter>
//       <StyleCard
//         title="Styled Card Example"
//         subtitle="Learn about inline styling in React"
//         description="This card demonstrates two headings and a single line paragraph using inline styles."
//       />
//       <InfoBox
//         title="Important Notice"
//         message="Admissions are open for the new batch at Aptech Pakistan."
//       />
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/About" element={<About />} />
//         <Route path="/Contact" element={<Contact />} />
//         <Route path="/Services" element={<Services />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

// For infobox
import InfoBox from "./components/InfoBox";
function App(){
    return(
        <div>
            <h1>React CSS Modules Example</h1>

            <InfoBox
            title="CSS Module"
            message="This component is styles using CSS Modules"
            />
            <InfoBox
            title="Scoped Styling"
            message="This styles only aply to this component"
            />
            <InfoBox
            title="Best Practices"
            message="CSS modules help avoid class name confilcts"
            />
        </div>
    )
}

export default App;
