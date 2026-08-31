// 1:1 Pixel-Perfect Resume Formatter & PDF Downloader matching uploaded Resume format

export function downloadResumePDF() {
  const resumeHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>BURRI_VISHNU_VENKATA_RAMA_SAI_RESUME</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 14mm 16mm;
    }
    *, *:before, *:after {
      box-sizing: border-box;
    }
    body {
      font-family: 'Times New Roman', Times, Georgia, serif;
      color: #000000;
      background-color: #ffffff;
      line-height: 1.28;
      font-size: 10pt;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    .header {
      text-align: center;
      margin-bottom: 12px;
    }
    .header h1 {
      margin: 0 0 3px 0;
      font-size: 17pt;
      font-weight: 400;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      font-family: 'Times New Roman', Times, serif;
    }
    .header .subtitle {
      font-size: 9.5pt;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 4px;
      font-family: 'Times New Roman', Times, serif;
    }
    .header .contact-line {
      font-size: 9pt;
      color: #111;
      letter-spacing: 0.2px;
    }
    .header .contact-line a {
      color: #000000;
      text-decoration: none;
    }

    .section-title {
      font-size: 10pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 0.75pt solid #000000;
      padding-bottom: 1px;
      margin-top: 10px;
      margin-bottom: 4px;
    }

    .summary-p {
      margin: 3px 0 6px 0;
      font-size: 9.2pt;
      text-align: justify;
      line-height: 1.32;
    }

    .row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 9.5pt;
      margin-bottom: 1px;
    }
    .row-bold {
      font-weight: bold;
    }
    .row-italic {
      font-style: italic;
      font-size: 9pt;
      margin-bottom: 2px;
    }

    .bullet-list {
      margin: 2px 0 6px 14px;
      padding: 0;
      list-style-type: none;
    }
    .bullet-list li {
      position: relative;
      padding-left: 10px;
      margin-bottom: 2px;
      font-size: 9.2pt;
      line-height: 1.3;
      text-align: justify;
    }
    .bullet-list li::before {
      content: "◦";
      position: absolute;
      left: 0;
      font-size: 10pt;
    }

    .project-item {
      margin-bottom: 6px;
    }
    .project-title-line {
      font-size: 9.2pt;
      margin: 2px 0 1px 0;
      line-height: 1.3;
      text-align: justify;
    }
    .project-title-line strong {
      font-weight: bold;
    }
    .links-tag {
      font-style: italic;
      color: #222;
      font-size: 8.8pt;
      margin-left: 4px;
    }
    .stack-line {
      font-size: 8.8pt;
      margin-left: 10px;
      margin-bottom: 4px;
    }
    .stack-line strong {
      font-weight: bold;
    }

    .skills-block {
      font-size: 9.2pt;
      line-height: 1.38;
      margin-top: 3px;
    }
    .skills-block div {
      margin-bottom: 1px;
    }
    .skills-block strong {
      font-weight: bold;
    }

    .cert-list {
      margin: 2px 0 0 14px;
      padding: 0;
      font-size: 9.2pt;
      list-style-type: disc;
    }
    .cert-list li {
      margin-bottom: 2px;
    }

    @media print {
      body {
        padding: 0;
      }
      .no-print {
        display: none !important;
      }
    }
  </style>
</head>
<body>

  <!-- Header -->
  <div class="header">
    <h1>BURRI VISHNU VENKATA RAMA SAI</h1>
    <div class="subtitle">SOFTWARE ENGINEER · AI & DATA SCIENCE</div>
    <div class="contact-line">
      +91-6301910135 &nbsp;|&nbsp; 2300080221aids@gmail.com &nbsp;|&nbsp; linkedin.com/in/burri-vishnu<br>
      github.com/Burrisaiyadav &nbsp;|
    </div>
  </div>

  <!-- SUMMARY -->
  <div class="section-title">SUMMARY</div>
  <p class="summary-p">
    Final-year AI & Data Science student specializing in NLP and computer vision, focused on building products that create
    real-world impact. Co-founded Artikin, where I led a team of 10+ members to build a production-ready platform for the
    creative industry and contributed to generating funding for the venture. Experienced in full-stack development, AI/ML, and
    turning ideas into scalable products. Looking to bring the same ownership and problem-solving mindset to Software
    Engineering or ML Engineering roles.
  </p>

  <!-- EDUCATION -->
  <div class="section-title">EDUCATION</div>
  <div class="row row-bold">
    <span>KL University</span>
    <span>Vijayawada, India</span>
  </div>
  <div class="row row-italic">
    <span>B.Tech, Artificial Intelligence & Data Science, CGPA: 8.64/10</span>
    <span>2023 – 2027</span>
  </div>

  <div class="row row-bold" style="margin-top: 3px;">
    <span>Sri Sadhana JR College</span>
    <span>Markapur, India</span>
  </div>
  <div class="row row-italic">
    <span>Intermediate, APBIE – PCM</span>
    <span>2021 – 2023</span>
  </div>

  <div class="row row-bold" style="margin-top: 3px;">
    <span>Vasavi Vidyanikethan</span>
    <span>Markapur, India</span>
  </div>
  <div class="row row-italic">
    <span>Secondary (Class X), BSEAP</span>
    <span>2021</span>
  </div>

  <!-- ACHIEVEMENTS & HACKATHONS -->
  <div class="section-title">ACHIEVEMENTS & HACKATHONS</div>
  <div class="row row-bold">
    <span>AI Product Innovation —- Artikin</span>
    <span>Hyderabad</span>
  </div>
  <div class="row row-italic">
    <span>Fullstack Developer, Co-founder</span>
    <span>2025</span>
  </div>
  <ul class="bullet-list">
    <li>Architected and integrated AI-powered features using LLMs, NLP, Computer Vision, and Generative AI, enhancing product innovation and user engagement.</li>
    <li>Contributed to attracting an international investment proposal (Ireland) by building scalable AI solutions that enhanced talent discovery, creator engagement, and the overall creative ecosystem.</li>
  </ul>

  <div class="row row-bold">
    <span>Business Impact Project</span>
    <span>Remote</span>
  </div>
  <div class="row row-italic">
    <span>Freelance Full-Stack Software Developer</span>
    <span>2025</span>
  </div>
  <ul class="bullet-list">
    <li>Designed, developed, and deployed a scalable platform using React, SpringBoot, SQL, REST APIs, and Git.</li>
    <li>Delivered an end-to-end platform, managing the complete SDLC from requirements to deployment, enabling the client to generate approximately 1 Crore in annual business turnover</li>
  </ul>

  <!-- PROJECTS -->
  <div class="section-title">PROJECTS</div>
  <div class="project-item">
    <div class="project-title-line">
      • <strong>AI-Powered Rural Workforce & Agricultural Service Platform:</strong> Developed a full-stack AI application connecting daily wage workers, farmers, and machinery providers through AI-powered job matching, location-based services, secure authentication, REST APIs, and PostgreSQL, delivering a scalable platform for rural workforce and agricultural service management. <span class="links-tag">GitHub Live</span>
    </div>
    <div class="stack-line">
      <strong>Stack:</strong> React.js, TypeScript, PostgreSQL, JWT, Google Maps API, Git
    </div>
  </div>

  <div class="project-item">
    <div class="project-title-line">
      • <strong>Hand Gesture Music Controller :</strong> Real-time computer vision application enabling touchless music control through dynamic hand gestures using MediaPipe and OpenCV. Implemented robust hand landmark detection, gesture recognition, and low-latency interaction to deliver an intuitive HCI experience. <span class="links-tag">GitHub Live</span>
    </div>
    <div class="stack-line">
      <strong>Stack:</strong> Python, OpenCV, MediaPipe, NumPy
    </div>
  </div>

  <div class="project-item">
    <div class="project-title-line">
      • <strong>TrustPay — Guidewire Hackathon:</strong> Payment gateway application developed for the Guidewire Hackathon, enabling secure online transactions with real-time payment verification, order management, and a seamless end-to-end payment experience through a scalable architecture. <span class="links-tag">GitHub</span>
    </div>
    <div class="stack-line">
      <strong>Stack:</strong> React.js, Spring Boot, SQL, Razorpay
    </div>
  </div>

  <!-- TECHNICAL SKILLS -->
  <div class="section-title">TECHNICAL SKILLS</div>
  <div class="skills-block">
    <div><strong>AI / ML:</strong> Machine Learning, Deep Learning, LLMs, NLP, Computer Vision</div>
    <div><strong>Languages:</strong> Python, Java, JavaScript, HTML/CSS, SQL</div>
    <div><strong>Frameworks:</strong> React.js, Spring Boot, Express.js, Tailwind CSS, Bootstrap</div>
    <div><strong>Databases:</strong> MySQL, PostgreSQL</div>
    <div><strong>Dev Tools:</strong> Git, GitHub, VS Code, Jupyter Notebook, Figma</div>
  </div>

  <!-- CERTIFICATIONS -->
  <div class="section-title">CERTIFICATIONS</div>
  <ul class="cert-list">
    <li>Oracle cloud Infrastructure 2025</li>
    <li>Cambridge English Certificate</li>
  </ul>

</body>
</html>
  `;

  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(resumeHtml);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  } else {
    const blob = new Blob([resumeHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Burri_Vishnu_Venkata_Rama_Sai_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
