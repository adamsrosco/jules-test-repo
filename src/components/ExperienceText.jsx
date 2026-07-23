import React from 'react';

export default function ExperienceText() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '400vh', pointerEvents: 'none' }}>

      {/* Floor 1: Architecture */}
      <div style={{ position: 'absolute', top: '10vh', left: '5vw', width: '30vw', pointerEvents: 'auto', background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '12px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#fff' }}>Software Architecture</h1>
        <h2 style={{ color: '#81d4fa' }}>Backend & Infrastructure</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#eceff1' }}>
          Extensive experience designing scalable software applications and architecture.
          Proficient with modern DevOps and containerization tools including <strong>Docker</strong> and <strong>Kubernetes</strong>.
          Strong background in backend services with <strong>C#</strong>, message brokering using <strong>RabbitMQ</strong>,
          container management via <strong>Rancher</strong>, building <strong>Serverless</strong> functions, and
          implementing robust observability with <strong>Open Telemetry</strong>.
        </p>
      </div>

      {/* Floor 2: Cyber Security */}
      <div style={{ position: 'absolute', top: '110vh', left: '5vw', width: '30vw', pointerEvents: 'auto', background: 'rgba(0,0,0,0.6)', border: '1px solid #ff00ff', padding: '2rem', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#ff00ff', textShadow: '0 0 10px #ff00ff' }}>Cyber Security</h1>
        <h2 style={{ color: '#00ff00' }}>Web App Penetration Testing</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#e0e0e0' }}>
          Certified in web application penetration testing. Expertise in identifying and mitigating security vulnerabilities across modern web architectures.
          Experienced in ethical hacking, risk assessment, and securing infrastructure against sophisticated threats.
        </p>
      </div>

      {/* Floor 3: iOS Dev */}
      <div style={{ position: 'absolute', top: '210vh', left: '5vw', width: '30vw', pointerEvents: 'auto', background: 'rgba(255,255,255,0.9)', padding: '2rem', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#111' }}>iOS Native Dev</h1>
        <h2 style={{ color: '#546e7a' }}>iPhone & iPad</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#37474f' }}>
          Specialized in developing native mobile applications for the Apple ecosystem.
          Deep understanding of <strong>Objective-C</strong> and <strong>Swift</strong>.
          Proven track record of delivering polished, high-performance applications tailored for both iPhone and iPad platforms.
        </p>
      </div>

      {/* Floor 4: Hobbies */}
      <div style={{ position: 'absolute', top: '310vh', left: '5vw', width: '30vw', pointerEvents: 'auto', background: 'rgba(78, 52, 46, 0.8)', padding: '2rem', borderRadius: '12px', backdropFilter: 'blur(10px)', border: '2px solid #ff9800' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#ffcc80' }}>The Basement</h1>
        <h2 style={{ color: '#ff9800' }}>Hobby Electronics</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#fff' }}>
          When I'm not writing code for work, I'm down in the basement tinkering with electronics.
          From building custom circuits on breadboards and programming microcontrollers, to soldering and hooking up LEDs.
          It's all about hands-on creation and exploring hardware fundamentals.
        </p>
      </div>

    </div>
  );
}
