import aboutImg from './../assets/ABout US page.jpg'

function About (){
    return (
        <div>
        <h1>About Us</h1>
        <p>We are group of students learning ReactJs at Aptech Pakistan</p>
        <img src={aboutImg} alt="About us" width="500" />
   </div>
    )

}

export default About;