import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import avadheshsharma from './images/avadheshsharma.png.webp';
import sagarsharma from './images/sagarsharma.webp';
import umeshkumar from './images/umeshkumar.webp';
import vijaysharma from './images/vijaysharma.webp';
import logo from './images/LOGO_1771930653497.webp';
//import heroImage from './images/hero-image.jpg';


function App() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for reaching out! We will contact you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <div className="App">
            {/* Navbar */}
            <nav className="navbar">
                <div className="navbar-container">
                    <div className="logo">
                        <img src={logo} alt="logo" />
                    </div>
                    <ul className="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#courses">Courses</a></li>
                        <li><a href="#team">Team</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="hero">
                <div className="hero-content">
                    <h1>Welcome to DS Science Academy</h1>
                    <p>NO. 1 Institute for IIT JEE and NEET Coaching</p>
                    <p style={{fontSize: '1.1rem', marginBottom: '2rem'}}>
                        Leading your path to success since 2004
                    </p>
                    <button className="cta-button">Start Your Journey</button>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="about">
                <div className="container">
                    <h2 className="section-title">About Us</h2>
                    <div className="about-content">
                        <div className="about-text">
                            <h2>Only the best can lead you to be the best</h2>
                            <p>
                                DS Science Institute has been the premier coaching institute for IIT JEE and NEET in Gangapur City for the past 22 years.
                            </p>
                            <p>
                                We are committed to imparting quality education to Indian youth, guiding them towards their dreams of becoming engineers and doctors.
                            </p>
                            <p>
                                Our institute has established itself as a beacon of excellence, providing comprehensive guidance to students appearing for competitive exams.
                            </p>
                        </div>
                        <div className="about-stats">
                            <div className="stat-box">
                                <div style={{fontSize: '2.5rem', color: '#667eea', fontWeight: 'bold'}}>10,000+</div>
                                <p>Students Trained</p>
                            </div>
                            <div className="stat-box">
                                <div style={{fontSize: '2.5rem', color: '#667eea', fontWeight: 'bold'}}>95%</div>
                                <p>Success Rate</p>
                            </div>
                            <div className="stat-box">
                                <div style={{fontSize: '2.5rem', color: '#667eea', fontWeight: 'bold'}}>50+</div>
                                <p>Experienced Educators</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <h2 className="section-title">Why Choose Us?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">👨‍🏫</div>
                            <h3>Expert Faculty</h3>
                            <p>Highly qualified and experienced educators, engineers, and Ex-IITians on our team</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📚</div>
                            <h3>Comprehensive Curriculum</h3>
                            <p>Meticulously designed courses covering all aspects of JEE and NEET preparation</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💻</div>
                            <h3>Modern Facilities</h3>
                            <p>State-of-the-art classrooms and digital learning platforms for better understanding</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🎯</div>
                            <h3>Personalized Guidance</h3>
                            <p>One-on-one mentoring and personalized study plans for each student</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📊</div>
                            <h3>Regular Assessments</h3>
                            <p>Mock tests and regular evaluations to track progress and improve performance</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Proven Track Record</h3>
                            <p>Thousands of students successfully cleared JEE and NEET with our guidance</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Courses Section */}
            <section id="courses" className="courses">
                <div className="container">
                    <h2 className="section-title">Our Courses</h2>
                    <div className="courses-grid">
                        <div className="course-card">
                            <h3>JEE Main & Advanced</h3>
                            <ul>
                                <li>Physics Mastery</li>
                                <li>Chemistry Excellence</li>
                                <li>Mathematics Proficiency</li>
                                <li>Full Syllabus Coverage</li>
                                <li>Regular Mock Tests</li>
                            </ul>
                            <button className="cta-button">Enroll Now</button>
                        </div>
                        <div className="course-card">
                            <h3>NEET Preparation</h3>
                            <ul>
                                <li>Biology Comprehensive</li>
                                <li>Chemistry Focus</li>
                                <li>Physics Intensive</li>
                                <li>MCQ Practice</li>
                                <li>Doubt Sessions</li>
                            </ul>
                            <button className="cta-button">Enroll Now</button>
                        </div>
                        <div className="course-card">
                            <h3>Foundation Course</h3>
                            <ul>
                                <li>Class 9-10 Concepts</li>
                                <li>Strong Foundation</li>
                                <li>Interactive Classes</li>
                                <li>Concept Clarity</li>
                                <li>Early Start Program</li>
                            </ul>
                            <button className="cta-button">Enroll Now</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section id="team" className="team">
                <div className="container">
                    <h2 className="section-title">Our Expert Team</h2>
                    <div className="team-grid">
                        <div className="team-card">
                            <div className="team-card-header">
                             <img src={umeshkumar} alt="Er. Umesh Kumar Sharma" />
                            </div>
                            <div className="team-card-content">
                                <h3>Er. Umesh Kumar Sharma</h3>
                                
                                <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Founder Director</p>
                            </div>
                        </div>
                        <div className="team-card">
                            <div className="team-card-header">
                             <img src={vijaysharma} alt="Vijay sharma" />
                            </div>
                            <div className="team-card-content">
                                <h3>Vijay Sharma</h3>
                                
                                <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Academic Director</p>
                            </div>
                        </div>
                        <div className="team-card">
                            <div className="team-card-header">
                             <img src={avadheshsharma} alt="Avadhesh Kumar sharma" />
                            </div>
                            <div className="team-card-content">
                                <h3>Avadhesh Sharma</h3>
                                
                                <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Chief Managing Director</p>
                            </div>
                        </div>
                        <div className="team-card">
                            <div className="team-card-header">
                             <img src={sagarsharma} alt="Sagar sharma" />
                            </div>
                            <div className="team-card-content">
                                <h3>Sagar Sharma</h3>
                                
                                <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Managing Director</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="contact">
                <div className="container">
                    <h2 className="section-title">Get In Touch</h2>
                    <div className="contact-content">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>About Us</h3>
                        <p>DS Science Academy - Your partner in achieving dreams of IIT JEE and NEET success.</p>
                    </div>
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#courses">Courses</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h3>Contact Info</h3>
                        <ul>
                            <li>📍 Gangapur City, Rajasthan</li>
                            <li>📞 +91-1234-567890</li>
                            <li>📧 info@dsscience.academy</li>
                            <li>🕐 Mon-Sat: 9AM - 6PM</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 DS Science Academy. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
