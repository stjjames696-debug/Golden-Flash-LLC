import React, { Component } from "react";
import Header from "../components/Hero/Header";
import AboutSection from "../components/AboutSection/AboutSection";
import ServiceList from "../components/Services/ServiceList";
import WhyUs from "../components/WhyUs/WhyUs";
import Process from "../components/Process/Process";
import Portfolio from "../components/Portfolio/Portfolio";
import SponsorsList from "../components/SponsorsList";
import TestimonialList from "../pages/TestimonialPage/TestimonialList";
import ContactSection from "../components/ContactSection/ContactSection";
import web from "../images/web-programming.svg";
import app from "../images/app-design.svg";
import office from "../images/office.svg";
import training from "../images/training.svg";
import anne from "../images/image-anne.jpg";
import colton from "../images/image-colton.jpg";
import irene from "../images/image-irene.jpg";
import "../pages/TestimonialPage/Testimonialpage.css";

class Home extends Component {
  constructor() {
    super();
    this.state = {
      Services: [
        {
          id: 1,
          svg: web,
          Service: "MVP Development",
          text: "Launch your startup idea fast with a lean, validated minimum viable product built for real user feedback.",
        },
        {
          id: 2,
          svg: app,
          Service: "Web App Development",
          text: "Scalable, modern web applications tailored for small businesses — from dashboards to full SaaS products.",
        },
        {
          id: 3,
          svg: office,
          Service: "UI/UX Design",
          text: "Clean, trustworthy interfaces that convert visitors into customers. Mobile-first by default.",
        },
        {
          id: 4,
          svg: training,
          Service: "Tech Consulting",
          text: "Strategic guidance on stack, architecture, and go-to-market — so you ship smarter, not slower.",
        },
      ],
      users: [
        {
          id: 1,
          image: colton,
          name: "Colton Smith",
          message:
            "We needed the same printed design as the one we had ordered a week prior. Not only did they find the original order, but we also received it in time. Excellent!",
        },
        {
          id: 2,
          image: irene,
          name: "Irene Roberts",
          message:
            "Customer service is always excellent and very quick turn around. Completely delighted with the simplicity of the purchase and the speed of delivery.",
        },
        {
          id: 3,
          image: anne,
          name: "Anne Wallace",
          message:
            "Put an order with this company and can only praise them for the very high standard. Will definitely use them again and recommend them to everyone!",
        },
      ],
    };
  }

  render() {
    const { Services, users } = this.state;
    return (
      <main>
        <Header />
        <SponsorsList />
        <ServiceList data={Services} />
        <WhyUs />
        <AboutSection />
        <Process />
        <Portfolio />
        <section id="testimonials" className="landing-section" aria-labelledby="testimonials-heading">
          <div className="section-container">
            <p className="section-label">Testimonials</p>
            <h2 id="testimonials-heading" className="section-heading">
              What our clients say
            </h2>
            <div className="landing-testimonials mt-8">
              <TestimonialList data={users} />
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
    );
  }
}

export default Home;
