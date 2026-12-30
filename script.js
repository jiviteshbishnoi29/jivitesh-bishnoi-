// SET YOUR BUSINESS WHATSAPP NUMBER HERE.
// India example: "919876543210" (country code + number; no plus sign, spaces or hyphens).
const WHATSAPP_NUMBER = "919799126830";

const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  })
);
document.getElementById("year").textContent = new Date().getFullYear();

const websiteDetails = {
  business: {
    title: "Business Website",
    description:
      "A professional online home for a company, local business or service provider. It explains what the business does, builds confidence and gives potential customers a clear way to enquire.",
    features: [
      "Home page with a strong introduction",
      "About, services and service-detail pages",
      "Photo gallery, testimonials and FAQs",
      "Contact section with WhatsApp, phone or email links",
      "Basic on-page SEO and responsive layout",
    ],
    audience:
      "Small businesses, local shops, consultants, service providers, startups and growing companies.",
    next: "Share your business name, services, location and the action you want visitors to take.",
  },
  ecommerce: {
    title: "E-commerce Store",
    description:
      "A product-focused online store where customers can browse collections, view product details and move toward an order. Payments, inventory and order management require suitable third-party or backend services.",
    features: [
      "Home page and product categories",
      "Product cards, detail pages and image galleries",
      "Cart or enquiry-to-order flow, depending on scope",
      "Payment gateway and order tools through supported integrations",
      "Mobile-first shopping experience",
    ],
    audience:
      "Retailers, product makers, clothing brands, gift stores and businesses planning to sell online.",
    next: "List your products, delivery areas, payment preferences and how orders should be managed.",
  },
  portfolio: {
    title: "Portfolio Website",
    description:
      "A visual presentation of your best work, skills and experience. It helps a potential client, employer or collaborator quickly understand what you can do.",
    features: [
      "Personal introduction and skills",
      "Project gallery with descriptions",
      "Case studies and client feedback",
      "Resume or work-sample links",
      "Contact and social profile links",
    ],
    audience:
      "Freelancers, designers, photographers, developers, editors, students and creative professionals.",
    next: "Collect your bio, best projects, images, skills and contact details.",
  },
  agency: {
    title: "Agency Website",
    description:
      "A structured website for a team or service business. It positions the brand clearly, explains each service and guides visitors toward a project enquiry.",
    features: [
      "Service overview and individual service pages",
      "About, team and work/portfolio sections",
      "Process, FAQs and testimonials",
      "Lead enquiry form or WhatsApp contact",
      "SEO-friendly page structure",
    ],
    audience:
      "Digital agencies, marketing teams, creative studios, consultants and professional service firms.",
    next: "Share your services, target customers, brand style and examples of work.",
  },
  restaurant: {
    title: "Restaurant & Café Website",
    description:
      "A welcoming website that helps guests discover your food, understand the menu and find or contact your location.",
    features: [
      "Menu with categories and item descriptions",
      "Food photography and venue gallery",
      "Location, map link and opening hours",
      "Table enquiry or reservation request",
      "WhatsApp contact and mobile-friendly layout",
    ],
    audience:
      "Restaurants, cafés, bakeries, cloud kitchens, food trucks and catering services.",
    next: "Prepare your menu, food photos, address, opening hours and reservation process.",
  },
  realestate: {
    title: "Real Estate Website",
    description:
      "A property showcase that organizes listings and helps buyers or tenants ask for more information.",
    features: [
      "Property listing cards and detail layouts",
      "Property photos, key features and location",
      "Search or filter options where required",
      "Agent or company profile",
      "Call, WhatsApp and viewing enquiry links",
    ],
    audience:
      "Real estate agents, brokers, builders, rental managers and property consultants.",
    next: "Share sample listings, property fields, locations and how you want enquiries delivered.",
  },
  education: {
    title: "Education Website",
    description:
      "A clear online presence for an institute, tutor or course provider, with information that helps learners and parents understand the offering.",
    features: [
      "Courses, classes and subject information",
      "Faculty or tutor introduction",
      "Admission and enquiry details",
      "Schedule, announcements and resources",
      "Optional student portal or LMS integration (separate scope)",
    ],
    audience:
      "Coaching centers, tutors, schools, training institutes and online educators.",
    next: "Prepare course details, class levels, schedules, admission steps and contact information.",
  },
  booking: {
    title: "Booking & Appointment Website",
    description:
      "A convenient way for visitors to request a service slot or appointment. Live availability, reminders and calendar syncing need a connected booking system.",
    features: [
      "Service list and appointment information",
      "Booking request form",
      "WhatsApp or email confirmation route",
      "Calendar/booking integration if required",
      "Staff, location and availability details",
    ],
    audience:
      "Salons, consultants, trainers, repair services, clinics and appointment-based businesses.",
    next: "Explain your services, working hours, staff availability and booking rules.",
  },
  landing: {
    title: "Landing Page",
    description:
      "A focused single-page experience for one offer, product, campaign or launch. Every section supports one clear visitor action.",
    features: [
      "Headline and clear value proposition",
      "Benefits, features and visuals",
      "Social proof or FAQs",
      "One primary enquiry or signup action",
      "Campaign tracking integration if required",
    ],
    audience:
      "New product launches, promotions, lead campaigns, events and single-service businesses.",
    next: "Tell me the offer, target audience, key message and the action visitors should take.",
  },
  blog: {
    title: "Blog & News Website",
    description:
      "A content-led website for publishing articles, updates and resources in an organized, readable format. A full publishing dashboard needs a CMS or backend setup.",
    features: [
      "Article categories and archive layout",
      "Readable article page design",
      "Author and featured-image areas",
      "Search and related content options",
      "CMS integration if you need to publish posts yourself",
    ],
    audience:
      "Writers, publishers, news projects, niche communities and businesses using content marketing.",
    next: "Share your topics, publishing frequency and whether you need a self-managed content dashboard.",
  },
  personal: {
    title: "Personal Brand Website",
    description:
      "A polished website centered on a person's expertise, story and services. It brings social profiles, work and contact details together in one place.",
    features: [
      "Personal introduction and professional story",
      "Services, expertise and achievements",
      "Media, speaking or project highlights",
      "Testimonials and social links",
      "Contact or collaboration enquiry",
    ],
    audience:
      "Creators, speakers, coaches, consultants, artists and public-facing professionals.",
    next: "Share your introduction, audience, achievements, content links and goals.",
  },
  webapp: {
    title: "Web Apps & Dashboards",
    description:
      "Interactive browser-based tools go beyond a static information website. They may include accounts, saved data, dashboards or workflows, so the backend, security and hosting must be planned separately.",
    features: [
      "Interactive user interface and dashboard screens",
      "Forms, filters and data views",
      "User login and database only with secure backend setup",
      "API and third-party service integrations",
      "Testing, access control and deployment planning",
    ],
    audience:
      "Businesses that need internal tools, customer portals, calculators, workflow apps or custom online systems.",
    next: "Describe the users, data involved, actions they need to perform and any existing systems to connect.",
  },
};

const panel = document.getElementById("detailPanel");
const cards = document.querySelectorAll(".website-card");
function showDetail(key) {
  const data = websiteDetails[key];
  if (!data) return;
  document.getElementById("detailTitle").textContent = data.title;
  document.getElementById("detailDescription").textContent = data.description;
  document.getElementById("detailFeatures").innerHTML = data.features
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.getElementById("detailAudience").textContent = data.audience;
  document.getElementById("detailNext").textContent = data.next;
  document.getElementById("detailCta").dataset.service = data.title;
  panel.hidden = false;
  cards.forEach((card) =>
    card.classList.toggle("active", card.dataset.detail === key)
  );
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
cards.forEach((card) =>
  card.addEventListener("click", () => showDetail(card.dataset.detail))
);
document.getElementById("closeDetail").addEventListener("click", () => {
  panel.hidden = true;
  cards.forEach((card) => card.classList.remove("active"));
});
document.getElementById("detailCta").addEventListener("click", () => {
  const service = document.getElementById("detailCta").dataset.service;
  document.getElementById("visitorType").value = service;
});

document.querySelectorAll("[data-prefill]").forEach((link) =>
  link.addEventListener("click", () => {
    document.getElementById("visitorType").value = link.dataset.prefill;
  })
);

function openWhatsApp(message) {
  if (!/^\\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert(
      "Please add your WhatsApp number in script.js first. Use country code + number without +, spaces or dashes."
    );
    return;
  }
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}
document.getElementById("sendWhatsApp").addEventListener("click", () => {
  const name = document.getElementById("visitorName").value.trim();
  const service = document.getElementById("visitorType").value;
  const details = document.getElementById("visitorDetails").value.trim();
  if (!name) {
    alert("Please enter your name first.");
    document.getElementById("visitorName").focus();
    return;
  }
  openWhatsApp(
    [
      "Hello Jivitesh! I visited your Digital Studio website and would like to discuss a project.",
      "",
      `Name: ${name}`,
      `Service: ${service}`,
      `Project details: ${details || "I'd like to discuss the requirements."}`,
    ].join("\\n")
  );
});
