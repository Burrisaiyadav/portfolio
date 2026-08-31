// Clean Resume Generator & Downloader for Burri Vishnu Venkata Rama Sai

export function downloadResumePDF() {
  const resumeHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Burri_Vishnu_Resume</title>
  <style>
    @page { margin: 15mm; size: A4; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1a1a1a;
      line-height: 1.4;
      font-size: 11pt;
      margin: 0;
      padding: 20px;
    }
    .header { text-align: center; border-bottom: 2px solid #222; padding-bottom: 8px; margin-bottom: 12px; }
    .header h1 { margin: 0 0 4px 0; font-size: 20pt; letter-spacing: 0.5px; text-transform: uppercase; }
    .header .title { font-size: 11pt; font-weight: 600; color: #444; margin-bottom: 4px; }
    .header .contact { font-size: 9.5pt; color: #333; }
    .header .contact a { color: #1a1a1a; text-decoration: none; }
    
    .section-title {
      font-size: 11.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      border-bottom: 1px solid #ccc;
      padding-bottom: 2px;
      margin-top: 14px;
      margin-bottom: 6px;
      color: #111;
    }
    .item-header { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 1px; font-size: 10.5pt; }
    .item-sub { display: flex; justify-content: space-between; font-style: italic; color: #444; font-size: 9.5pt; margin-bottom: 3px; }
    p { margin: 4px 0 6px 0; font-size: 10pt; text-align: justify; }
    ul { margin: 3px 0 8px 18px; padding: 0; font-size: 9.5pt; }
    li { margin-bottom: 3px; line-height: 1.35; }
    .skills-grid { font-size: 9.5pt; line-height: 1.5; }
    .skills-grid strong { color: #111; }
  </style>
</head>
<body>
  <div class="header">
    <h1>BURRI VISHNU VENKATA RAMA SAI</h1>
    <div class="title">SOFTWARE ENGINEER · AI & DATA SCIENCE</div>
    <div class="contact">
      +91-6301910135 &nbsp;|&nbsp; 2300080221aids@gmail.com &nbsp;|&nbsp; 
      linkedin.com/in/burri-vishnu &nbsp;|&nbsp; github.com/Burrisaiyadav
    </div>
  </div>

  <div class="section-title">SUMMARY</div>
  <p>
    Final-year AI & Data Science student specializing in NLP and computer vision, focused on building products that create real-world impact. Co-founded Artikin, where I led a team of 10+ members to build a production-ready platform for the creative industry and contributed to generating funding for the venture. Experienced in full-stack development, AI/ML, and turning ideas into scalable products. Looking to bring the same ownership and problem-solving mindset to Software Engineering or ML Engineering roles.
  </p>

  <div class="section-title">EDUCATION</div>
  <div class="item-header">
    <span>KL University</span>
    <span>Vijayawada, India</span>
  </div>
  <div class="item-sub">
    <span>B.Tech, Artificial Intelligence & Data Science, CGPA: 8.64/10</span>
    <span>2023 – 2027</span>
  </div>

  <div class="item-header" style="margin-top: 6px;">
    <span>Sri Sadhana JR College</span>
    <span>Markapur, India</span>
  </div>
  <div class="item-sub">
    <span>Intermediate, APBIE – PCM</span>
    <span>2021 – 2023</span>
  </div>

  <div class="item-header" style="margin-top: 6px;">
    <span>Vasavi Vidyanikethan</span>
    <span>Markapur, India</span>
  </div>
  <div class="item-sub">
    <span>Secondary (Class X), BSEAP</span>
    <span>2021</span>
  </div>

  <div class="section-title">ACHIEVEMENTS & HACKATHONS</div>
  <div class="item-header">
    <span>AI Product Innovation — Artikin</span>
    <span>Hyderabad</span>
  </div>
  <div class="item-sub">
    <span>Fullstack Developer, Co-founder</span>
    <span>2025</span>
  </div>
  <ul>
    <li>Architected and integrated AI-powered features using LLMs, NLP, Computer Vision, and Generative AI, enhancing product innovation and user engagement.</li>
    <li>Contributed to attracting an international investment proposal (Ireland) by building scalable AI solutions that enhanced talent discovery, creator engagement, and the overall creative ecosystem.</li>
  </ul>

  <div class="item-header" style="margin-top: 6px;">
    <span>Business Impact Project</span>
    <span>Remote</span>
  </div>
  <div class="item-sub">
    <span>Freelance Full-Stack Software Developer</span>
    <span>2025</span>
  </div>
  <ul>
    <li>Designed, developed, and deployed a scalable platform using React, Spring Boot, SQL, REST APIs, and Git.</li>
    <li>Delivered an end-to-end platform, managing the complete SDLC from requirements to deployment, enabling the client to generate approximately 1 Crore in annual business turnover.</li>
  </ul>

  <div class="section-title">PROJECTS</div>
  <div class="item-header">
    <span>AI-Powered Rural Workforce & Agricultural Service Platform (Dinasari)</span>
  </div>
  <div class="item-sub">
    <span>Stack: React.js, TypeScript, PostgreSQL, JWT, Google Maps API, Git</span>
  </div>
  <ul>
    <li>Developed a full-stack AI application connecting daily wage workers, farmers, and machinery providers through AI-powered job matching, location-based services, secure authentication, REST APIs, and PostgreSQL.</li>
  </ul>

  <div class="item-header" style="margin-top: 6px;">
    <span>Hand Gesture Music Controller & Air-Canvas</span>
  </div>
  <div class="item-sub">
    <span>Stack: Python, OpenCV, MediaPipe, NumPy</span>
  </div>
  <ul>
    <li>Real-time computer vision application enabling touchless music control and air drawing through dynamic hand gestures using MediaPipe and OpenCV with sub-15ms latency.</li>
  </ul>

  <div class="item-header" style="margin-top: 6px;">
    <span>TrustPay — Guidewire Hackathon</span>
  </div>
  <div class="item-sub">
    <span>Stack: React.js, Spring Boot, SQL, Razorpay</span>
  </div>
  <ul>
    <li>Payment gateway application developed for the Guidewire Hackathon, enabling secure online transactions with real-time payment verification, order management, and a seamless end-to-end payment experience.</li>
  </ul>

  <div class="section-title">TECHNICAL SKILLS</div>
  <div class="skills-grid">
    <div><strong>AI / ML:</strong> Machine Learning, Deep Learning, LLMs, NLP, Computer Vision, Generative AI</div>
    <div><strong>Languages:</strong> Python, Java, JavaScript, TypeScript, HTML/CSS, SQL</div>
    <div><strong>Frameworks:</strong> React.js, Spring Boot, Express.js, Tailwind CSS, Bootstrap</div>
    <div><strong>Databases:</strong> MySQL, PostgreSQL</div>
    <div><strong>Dev Tools:</strong> Git, GitHub, VS Code, Jupyter Notebook, Figma</div>
  </div>

  <div class="section-title">CERTIFICATIONS</div>
  <ul>
    <li>Oracle Cloud Infrastructure 2025</li>
    <li>Cambridge English Certificate</li>
  </ul>
</body>
</html>
  `;

  // Open printable window for instant PDF save / print
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(resumeHtml);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 350);
  } else {
    // Fallback blob download
    const blob = new Blob([resumeHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Burri_Vishnu_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
