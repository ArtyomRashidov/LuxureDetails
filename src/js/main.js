import menuBtn from "./components/menuBtn";
import playVideo from "./components/video";
import Aos from "aos";
import 'aos/dist/aos.css'

Aos.init({
  duration: 1000, 
  once: true      
})
menuBtn()
playVideo()