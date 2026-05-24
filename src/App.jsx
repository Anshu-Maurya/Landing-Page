import Hero from "./components/hero";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Header2 from "./components/Header2";
import Header3 from "./components/Header3";
import Footer from "./components/footer";

function App() {
  return (
   <main className=" antialiased text-neutral-800">
    <NavBar/>
    <Hero/>
    <Header/>
    <Header2/>
    <Header3/>
    <Footer/>
   </main>
    
  );
}
export default App;
