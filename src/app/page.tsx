import React from "react";
import Hero from "./components/hero";
import FirstHero from "./components/firsthero";
import Sechero from "./components/sechero";
import ThirdSec from "./components/thirdsec";
import ForthHero from "./components/forthhero";
import FifthHero from "./components/fifthhero";
import SixHero from "./components/sixhero";
import SevenHero from "./components/sevenhero";
import EightHero from "./components/eighthero";
import NineHero from "./components/ninehero";
import SanityChefData from "./components/sanitychef";
import SanityHomeData from "./components/sanityfood";
import SearchProducts from "./components/searchbar/searchproducts";



export default function Home() {
  return (
    <>
<SearchProducts/>

    <SanityChefData/>
    <SanityHomeData/>
<Hero/>
<FirstHero/>
<Sechero/>
<ThirdSec/>
<ForthHero/>
<FifthHero/>
<SixHero/>
<SevenHero/>
<EightHero/>
<NineHero/>


</>
  );
}




