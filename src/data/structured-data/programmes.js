// Structured data (JSON-LD) of the School of Engineering B.Tech programmes, keyed by "<school slug>/<programme slug>".
// Source: the SEO team's files, one per programme (Dec 2026). Which department pages show which programme's
// data is set in components/seo/JsonLd.jsx.
const PROGRAMME_STRUCTURED_DATA = {
  "school-of-engineering/b-tech-computer-science-and-engineering": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Engineering",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-computer-science-and-engineering/overview",
      "description": "B.Tech Computer Science & Engineering at Dayananda Sagar University, Bangalore: AI-first syllabus, specialisation tracks, fees, eligibility and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "425000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "505000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Computer Science & Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-computer-science-and-engineering/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSE at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,25,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,05,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSE at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech CSE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Can I specialise within B.Tech CSE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students choose from four tracks: AI Applications & Intelligent Systems; Intelligent Agents & Cloud Computing; IoT, Networks & Security; and AR/VR/XR. Minor and Honours programmes are also available."
          }
        },
        {
          "@type": "Question",
          "name": "Does B.Tech CSE include internships?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes: a 2-month summer internship after the 2nd, 4th or 6th semester, and a 3 to 4-month internship in the final semester."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-cse-ai-and-ml": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-cse-ai-and-ml/overview",
      "description": "B.Tech CSE (AI & ML) at Dayananda Sagar University, Bangalore: syllabus by year, deep learning and agentic AI, fees, eligibility and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "450000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "540000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CSE (AI & ML)",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-cse-ai-and-ml/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSE (AI & ML) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,40,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSE (AI & ML)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech CSE (AI & ML)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Does the programme include an internship?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The final semester includes an industry, research or Centre of Excellence internship, alongside the second capstone project."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-in-computer-science-and-engineering-artificial-intelligence": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Engineering (Artificial Intelligence)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-computer-science-and-engineering-artificial-intelligence/overview",
      "description": "B.Tech CSE (Artificial Intelligence) at Dayananda Sagar University, Bangalore: AI systems, cognitive robotics, AI security, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "450000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "540000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CSE (Artificial Intelligence)",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-computer-science-and-engineering-artificial-intelligence/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSE (AI) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,40,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between CSE (AI) and CSE (AI & ML) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both share a core of computer science, machine learning and deep learning. CSE (AI) adds autonomous systems and cognitive robotics, human-AI interaction and AI in computer security. CSE (AI & ML) adds natural language models, agentic AI and green AI computing."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSE (AI)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-cse-ai-and-data-science": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Engineering (Artificial Intelligence & Data Science)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-cse-ai-and-data-science/overview",
      "description": "B.Tech CSE (AI & Data Science) at Dayananda Sagar University, Bangalore: data mining to deep learning on the NVIDIA AI Factory, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "450000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "540000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CSE (AI & Data Science)",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-cse-ai-and-data-science/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSE (AI & DS) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,40,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between CSE (AI & DS) and CSE (Data Science) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "CSE (Data Science) is built around data engineering, big data and cloud data pipelines. CSE (AI & DS) combines data science with AI, with more weight on building and training AI models."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSE (AI & DS)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "What hardware do students train models on?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "DSU's NVIDIA AI Factory, with 20 NVIDIA DGX B200 nodes and 160 GPUs."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-in-cse-data-science": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Engineering (Data Science)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-cse-data-science/overview",
      "description": "B.Tech CSE (Data Science) at Dayananda Sagar University, Bangalore: big data, cloud data engineering, built-in certifications, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "425000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "505000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CSE (Data Science)",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-cse-data-science/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSE (Data Science) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,25,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,05,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "Which certifications do CSE (Data Science) students earn?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Microsoft Azure Data Fundamentals (DP-900) and Oracle OCI Data Science Professional are built into the Cloud Data Engineering course, and the current cohort is working towards AWS Certified Data Engineer - Associate."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSE (Data Science)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Can I leave the programme early with a qualification?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Under the 2026 scheme, students can exit with a certificate after the first year, a diploma after the second, an advanced diploma after the third, and the degree after the fourth."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-in-cse-cyber-security": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Engineering (Cyber Security)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-cse-cyber-security/overview",
      "description": "B.Tech CSE (Cyber Security) at Dayananda Sagar University, Bangalore: cyber range, forensics and AI security, syllabus by year, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "450000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "540000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CSE (Cyber Security)",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-cse-cyber-security/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSE (Cyber Security) at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,40,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSE (Cyber Security)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech CSE (Cyber Security)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Do students get hands-on security training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The department's Cyber Range is used for ethical hacking, penetration testing, forensics and incident response, and for Capture-the-Flag competitions."
          }
        },
        {
          "@type": "Question",
          "name": "Does the programme include an internship?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The final semester includes an industry, research or Centre of Excellence internship, alongside the second capstone project."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-in-computer-science-and-medical-engineering-cs-and-me": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Medical Engineering (CSME)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-computer-science-and-medical-engineering-cs-and-me/overview",
      "description": "B.Tech Computer Science & Medical Engineering (CSME) at Dayananda Sagar University, Bangalore: AI for healthcare, medical devices, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "425000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "505000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CS & Medical Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-computer-science-and-medical-engineering-cs-and-me/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CSME at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,25,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,05,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech CSME?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech CSME?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Biology in 12th for CSME?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The eligibility is the same as other B.Tech programmes: Physics and Mathematics, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a technical vocational subject."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-in-artificial-intelligence-and-robotics": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Artificial Intelligence & Robotics Engineering",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-artificial-intelligence-and-robotics/overview",
      "description": "B.Tech AI & Robotics at Dayananda Sagar University, Bangalore: robot mechanics, ROS, robotic vision and autonomous systems, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "450000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "505000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "AI & Robotics",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-artificial-intelligence-and-robotics/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech AI & Robotics at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹4,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹5,05,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech AI & Robotics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech AI & Robotics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Is there an internship in B.Tech AI & Robotics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A mandatory 4-week internship during the vacations, and a research or industry internship in the final semester."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-cst": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Computer Science & Technology",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-cst/overview",
      "description": "B.Tech Computer Science & Technology at Dayananda Sagar University, Bangalore: computer science with entrepreneurship and startups, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "375000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "455000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Computer Science & Technology",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-cst/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech CS & Technology at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹3,75,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹4,55,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech Computer Science & Technology?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech Computer Science & Technology?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "How is Computer Science & Technology different from CSE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "About half the programme is core computer science. The rest covers technology frameworks such as AI and cloud, and entrepreneurship, with startup support from AIC-DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Can I join in the second year or change branch?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The 2025-29 regulations allow lateral entry into the second year for diploma holders and B.Sc graduates, and a change of branch on merit after the first two semesters."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-electronics-and-communication-engineering": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Electronics & Communication Engineering (ECE)",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-electronics-and-communication-engineering/overview",
      "description": "B.Tech Electronics & Communication Engineering (ECE) at Dayananda Sagar University, Bangalore: VLSI, embedded systems, fees, eligibility and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "350000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "430000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Electronics & Communication Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-electronics-and-communication-engineering/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech ECE at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹3,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹4,30,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech ECE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech ECE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Does B.Tech ECE cover VLSI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. CMOS VLSI Design and VLSI Testing & Verification are core courses in the third year, and the department has a Cadence EDA Lab for VLSI design and verification."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-mechanical-engineering": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Mechanical Engineering",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-mechanical-engineering/overview",
      "description": "B.Tech Mechanical Engineering at Dayananda Sagar University, Bangalore: EVs, robotics, additive manufacturing, NVIDIA and Bosch courses, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "350000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "430000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mechanical Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-mechanical-engineering/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech Mechanical Engineering at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹3,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹4,30,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech Mechanical Engineering?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech Mechanical Engineering?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Does B.Tech Mechanical Engineering cover electric vehicles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Hybrid & Electric Vehicles is one of seven elective domains, with courses such as Hybrid Vehicle Architecture & Powertrains and Power Electronics for Electric Vehicles."
          }
        },
        {
          "@type": "Question",
          "name": "Does the programme include certifications?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Several courses are NVIDIA Deep Learning Institute certification courses, and students can take a Bosch Rexroth Automation course."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ],
  "school-of-engineering/b-tech-in-aerospace-engineering": [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      "name": "B.Tech in Aerospace Engineering",
      "url": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-aerospace-engineering/overview",
      "description": "B.Tech Aerospace Engineering at Dayananda Sagar University, Bangalore: aircraft, spacecraft, UAVs and avionics, Dassault Systèmes CoE, fees and admission.",
      "educationalCredentialAwarded": "Bachelor of Technology (B.Tech)",
      "educationalProgramMode": "full-time",
      "timeToComplete": "P4Y",
      "programPrerequisites": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates).",
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Dayananda Sagar University",
        "url": "https://dsu.edu.in/",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Devarakaggalahalli, Harohalli, Kanakapura Road",
          "addressLocality": "Bengaluru South District",
          "addressRegion": "Karnataka",
          "postalCode": "562112",
          "addressCountry": "IN"
        }
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, admission through JEE Main, Uni-GAUGE or COMEDK ranking",
          "price": "350000",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "category": "Yearly fee 2027-28, other admissions",
          "price": "430000",
          "priceCurrency": "INR"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://dsu.edu.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "School of Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Aerospace Engineering",
          "item": "https://dsu.edu.in/schools/school-of-engineering/programs/b-tech-in-aerospace-engineering/overview"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the fee for B.Tech Aerospace Engineering at DSU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For 2027-28, ₹3,50,000 a year for admission through JEE Main, Uni-GAUGE or COMEDK ranking, and ₹4,30,000 a year for other admissions."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for B.Tech Aerospace Engineering?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass in PUC / 10+2 with Physics and Mathematics as compulsory subjects, plus one of Chemistry, Biotechnology, Biology, Computer Science, Electronics or a Technical Vocational subject, with at least 45% in these subjects taken together (40% for SC, ST and OBC candidates)."
          }
        },
        {
          "@type": "Question",
          "name": "Which entrance exams does DSU accept for B.Tech Aerospace Engineering?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KCET, COMEDK, Uni-GAUGE and JEE Main ranking. Students can also apply directly to DSU."
          }
        },
        {
          "@type": "Question",
          "name": "Is aerospace engineering the same as aeronautical engineering?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Aeronautical engineering covers aircraft. Aerospace engineering covers both aircraft and spacecraft, and DSU's programme includes satellite technologies and space electives."
          }
        },
        {
          "@type": "Question",
          "name": "Does the programme cover drones?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Unmanned Aerial Systems is a core course in the third year, and Urban Air Mobility is an elective."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the programme taught?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At DSU's School of Engineering campus in Harohalli: Devarakaggalahalli, Harohalli, Kanakapura Road, Bengaluru South District 562 112."
          }
        }
      ]
    }
  ]
};

export default PROGRAMME_STRUCTURED_DATA;
