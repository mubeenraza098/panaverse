
import Nav from "./components/nav";
import Corcourse from "./components/corcourse";
import Specializedtrack from "./components/specializedtrack";
import HeroSection from "./components/herosection";
import Footer from "./components/footer";
const Hello = () => {
  return (
    <div>
      <Nav/>
<HeroSection/>

 <Corcourse/> 
<Specializedtrack/>
<Footer></Footer>
 
    

      {/* main div end  */}
    </div>
  );
};

export default Hello;
