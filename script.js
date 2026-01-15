let loggedIn = false;

// All Jobs
// const jobs = [
//   { title: "Frontend Developer", company: "Google", location: "Bangalore", type: "Full Time" },
//   { title: "Backend Developer", company: "Amazon", location: "Hyderabad", type: "Remote" },
//   { title: "UI/UX Designer", company: "Microsoft", location: "Pune", type: "Internship" },
//   { title: "Java Developer", company: "Infosys", location: "Chennai", type: "Full Time" },
//   { title: "Data Analyst", company: "TCS", location: "Mumbai", type: "Hybrid" },
//   { title: "Project Manager", company: "Wipro", location: "Delhi", type: "Full Time" },
//   { title: "Graphic Designer", company: "Adobe", location: "Bangalore", type: "Part Time" },
//   { title: "DevOps Engineer", company: "Oracle", location: "Pune", type: "Full Time" },
//   { title: "Content Writer", company: "Zomato", location: "Bangalore", type: "Remote" },
//   { title: "Marketing Executive", company: "Flipkart", location: "Mumbai", type: "Full Time" },
//   { title: "Data Scientist", company: "IBM", location: "Hyderabad", type: "Full Time" },
//   { title: "Mobile App Developer", company: "Samsung", location: "Chennai", type: "Full Time" }
// ];
const jobs = [
  // IT & Development
  { title: "Frontend Developer", company: "Google", location: "Bangalore", type: "Full Time" },
  { title: "Backend Developer", company: "Amazon", location: "Hyderabad", type: "Remote" },
  { title: "UI/UX Designer", company: "Microsoft", location: "Pune", type: "Internship" },
  { title: "Java Developer", company: "Infosys", location: "Chennai", type: "Full Time" },
  { title: "Data Analyst", company: "TCS", location: "Mumbai", type: "Hybrid" },
  { title: "Data Scientist", company: "IBM", location: "Hyderabad", type: "Full Time" },
  { title: "DevOps Engineer", company: "Oracle", location: "Pune", type: "Full Time" },
  { title: "Mobile App Developer", company: "Samsung", location: "Chennai", type: "Full Time" },
  { title: "Cloud Engineer", company: "Accenture", location: "Bangalore", type: "Full Time" },
  { title: "Cybersecurity Analyst", company: "HCL", location: "Noida", type: "Remote" },

  // Design & Creative
  { title: "Graphic Designer", company: "Adobe", location: "Bangalore", type: "Part Time" },
  { title: "Content Writer", company: "Zomato", location: "Bangalore", type: "Remote" },
  { title: "Animator", company: "Pixar", location: "Mumbai", type: "Full Time" },
  { title: "Video Editor", company: "Netflix", location: "Bangalore", type: "Remote" },
  { title: "Product Designer", company: "Apple", location: "Pune", type: "Full Time" },

  // Management & Business
  { title: "Project Manager", company: "Wipro", location: "Delhi", type: "Full Time" },
  { title: "Marketing Executive", company: "Flipkart", location: "Mumbai", type: "Full Time" },
  { title: "Sales Manager", company: "Coca Cola", location: "Bangalore", type: "Full Time" },
  { title: "HR Executive", company: "Infosys", location: "Chennai", type: "Full Time" },
  { title: "Business Analyst", company: "Deloitte", location: "Hyderabad", type: "Full Time" },
  { title: "Operations Manager", company: "Amazon", location: "Kolkata", type: "Full Time" },

  // Finance & Analytics
  { title: "Accountant", company: "EY", location: "Mumbai", type: "Full Time" },
  { title: "Financial Analyst", company: "Goldman Sachs", location: "Bangalore", type: "Full Time" },
  { title: "Investment Banker", company: "JP Morgan", location: "Delhi", type: "Full Time" },
  { title: "Auditor", company: "KPMG", location: "Hyderabad", type: "Full Time" },

  // Healthcare
  { title: "Nurse", company: "Apollo Hospitals", location: "Chennai", type: "Full Time" },
  { title: "Physician", company: "Fortis", location: "Bangalore", type: "Full Time" },
  { title: "Lab Technician", company: "Medanta", location: "Gurgaon", type: "Full Time" },

  // Education
  { title: "Teacher", company: "K12 Schools", location: "Delhi", type: "Full Time" },
  { title: "Online Tutor", company: "BYJU'S", location: "Remote", type: "Remote" },
  { title: "Professor", company: "IIT Bombay", location: "Mumbai", type: "Full Time" },

  // Customer Service
  { title: "Customer Support Executive", company: "Amazon", location: "Bangalore", type: "Full Time" },
  { title: "Call Center Agent", company: "Concentrix", location: "Hyderabad", type: "Full Time" },
  { title: "Helpdesk Officer", company: "Infosys", location: "Pune", type: "Full Time" },

  // Logistics & Operations
  { title: "Logistics Coordinator", company: "DHL", location: "Mumbai", type: "Full Time" },
  { title: "Supply Chain Analyst", company: "Flipkart", location: "Bangalore", type: "Full Time" },
  { title: "Warehouse Manager", company: "Amazon", location: "Noida", type: "Full Time" },

  // Hospitality & Tourism
  { title: "Hotel Manager", company: "Taj Hotels", location: "Mumbai", type: "Full Time" },
  { title: "Chef", company: "Oberoi Hotels", location: "Delhi", type: "Full Time" },
  { title: "Tour Guide", company: "Thomas Cook", location: "Goa", type: "Full Time" },
  { title: "Flight Attendant", company: "IndiGo", location: "Bangalore", type: "Full Time" }
];

// Login function (any user allowed)
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if(username && password) {
    loggedIn = true;
    document.getElementById("loginPage").classList.remove("active");
    document.getElementById("jobsPage").classList.add("active");
    displayJobs(jobs);
  } else {
    document.getElementById("loginError").innerText = "Please enter username and password!";
  }
}

// Logout
function logout() {
  loggedIn = false;
  document.getElementById("loginPage").classList.add("active");
  document.getElementById("jobsPage").classList.remove("active");
}

// Display jobs
function displayJobs(jobArray) {
  const jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  jobArray.forEach(job => {
    jobList.innerHTML += `
      <div class="job-card">
        <h3>${job.title}</h3>
        <p class="company">${job.company}</p>
        <div class="tags">
          <span class="tag">${job.location}</span>
          <span class="tag">${job.type}</span>
        </div>
        <button class="apply" onclick="applyJob('${job.title}')">Apply Now</button>
      </div>
    `;
  });
}

// Apply for job
function applyJob(title) {
  if(!loggedIn) {
    alert("❌ Please login to apply for jobs!");
  } else {
    alert(`✅ You applied for ${title}`);
  }
}

// Search jobs
function searchJobs() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(value)
  );
  displayJobs(filtered);
}
