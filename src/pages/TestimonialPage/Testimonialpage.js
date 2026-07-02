import React, { Component } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import TestimonialList from "./TestimonialList";
import { COMPANY } from "../../constants/company";
import { PAGE_IMAGES } from "../../constants/images";
import anne from "../../images/image-anne.jpg";
import colton from "../../images/image-colton.jpg";
import irene from "../../images/image-irene.jpg";
import "../TestimonialPage/Testimonialpage.css";

const stats = [
  { number: "50+", label: "Projects delivered" },
  { number: "98%", label: "Client satisfaction" },
  { number: "24h", label: "Avg. response time" },
];

class Testimonialpage extends Component {
  constructor() {
    super();
    this.state = {
      users: [
        {
          id: 1,
          image: colton,
          name: "Colton Smith",
          message:
            "GoldenFlash LLC delivered our MVP ahead of schedule. Clear communication, solid architecture, and exactly what we needed to pitch investors.",
        },
        {
          id: 2,
          image: irene,
          name: "Irene Roberts",
          message:
            "Customer service is always excellent and turnaround is fast. Completely delighted with the simplicity of the process and the quality of the final product.",
        },
        {
          id: 3,
          image: anne,
          name: "Anne Wallace",
          message:
            "Professional from start to finish. They understood our startup constraints and built a solution we could actually launch. Highly recommend.",
        },
      ],
    };
  }

  render() {
    const { users } = this.state;

    return (
      <div className="testimonials-page">
        <PageHero
          label="Testimonials"
          title="What Our Clients Say"
          subtitle="Trusted by startups and small businesses building their next big idea"
          image={PAGE_IMAGES.testimonialsHero}
          imageAlt="Client testimonials"
        />

        <div className="page-content">
          <div className="section-container">
            <div className="page-grid-3 mb-12">
              {stats.map((stat, i) => (
                <div key={i} className="glass-card stat-card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <p className="stat-number">{stat.number}</p>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start mb-10">
              <div className="lg:w-1/3 glass-card overflow-hidden">
                <img
                  src={PAGE_IMAGES.testimonialsFeatured}
                  alt="Happy clients"
                  className="w-full h-56 lg:h-full object-cover min-h-[14rem]"
                  loading="lazy"
                />
              </div>
              <div className="lg:w-2/3">
                <p className="section-label text-left">Reviews</p>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Real feedback from real clients
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  We combine great products with excellent consulting service. Here&apos;s what
                  satisfied clients are saying about working with {COMPANY.legalName}.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["MVP Builds", "Web Apps", "Consulting"].map((tag) => (
                    <span key={tag} className="glass-card px-4 py-2 text-sm font-semibold text-blue-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="landing-testimonials">
              <TestimonialList data={users} />
            </div>

            <div className="glass-card p-8 mt-12 text-center">
              <h3 className="font-bold text-xl text-gray-900 mb-3">Join our satisfied clients</h3>
              <p className="text-gray-600 text-sm mb-6">Start your consulting engagement today.</p>
              <Link to="/contact" className="btn-primary">Request a quote</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Testimonialpage;
