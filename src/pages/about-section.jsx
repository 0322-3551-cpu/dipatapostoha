import React from "react";
import "../styles/about-section.css";

function AboutSection() {
  return (
    <section id="about-us" className="about-us-section">
      <div className="about-inner-container">

        {/* HEADER */}
        <div className="about-header">
          <h2 className="about-title">About StudPulse</h2>
          <p className="about-description">
            An IoT-powered health monitoring system designed to help students track their vital signs,
            detect stress patterns, and maintain optimal wellness through real-time data insights.
          </p>
        </div>

        {/* MISSION CARD */}
        <div className="mission-card">
          <h3 className="mission-title">Our Mission</h3>
          <p className="mission-text">
            We believe that student wellness is fundamental to academic success. <strong>StudPulse</strong> empowers
            students with actionable health insights by combining cutting-edge IoT sensors, artificial intelligence,
            and intuitive data visualization to create a comprehensive health monitoring ecosystem.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;
