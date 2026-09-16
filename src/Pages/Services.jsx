import servicesImg from './../assets/Servives page.jpg'

function Services() {
    return(
        <div>
            <h1>Our Services</h1>
            <p>We offer the following services:</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                <li>Web Development</li>
                <li>Mobile App Development</li>
                <li>Database Management</li>
                <li>UI/UX Design</li>
            </ul>
            <img src={servicesImg} alt="Services" width="500" />
        </div>
    )
}

export default Services;