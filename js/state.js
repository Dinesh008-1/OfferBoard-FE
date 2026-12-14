
// js/state.js

// Fixed application stages
export const STAGES = [
    { id: "wishlist", label: "Wishlist" },
    { id: "applied", label: "Applied" },
    { id: "interview", label: "Interview" },
    { id: "offer", label: "Offer" },
    { id: "rejected", label: "Rejected" }
];


// Central application state
export const state = {

    // All job applications
    applications: [

        // WISHLIST
        {
            id: "app-001",
            company: "Google",
            role: "Software Engineer",
            stage: "wishlist",
            jobType: "full-time",
            location: "Bangalore, India",
            source: "LinkedIn",
            salary: "₹18–22 LPA",
            jobLink: "https://careers.google.com/",
            appliedDate: "",
            deadline: "2026-12-16",
            followUpDate: "",
            priority: "high",
            notes: "Interested in the software engineering graduate role.",
            checklist: [],
            history: [
                { stage: "wishlist", date: "2026-12-10" }
            ],
            createdAt: "2026-12-10T10:00:00"
        },

        {
            id: "app-002",
            company: "Microsoft",
            role: "Frontend Developer",
            stage: "wishlist",
            jobType: "full-time",
            location: "Hyderabad, India",
            source: "Company Website",
            salary: "₹16–20 LPA",
            jobLink: "https://careers.microsoft.com/",
            appliedDate: "",
            deadline: "2026-12-20",
            followUpDate: "",
            priority: "medium",
            notes: "Prepare JavaScript and frontend fundamentals before applying.",
            checklist: [],
            history: [
                { stage: "wishlist", date: "2026-12-08" }
            ],
            createdAt: "2026-12-08T11:30:00"
        },


        // APPLIED
        {
            id: "app-003",
            company: "Amazon",
            role: "Software Development Engineer Intern",
            stage: "applied",
            jobType: "internship",
            location: "Bangalore, India",
            source: "LinkedIn",
            salary: "₹1.2 Lakh/month",
            jobLink: "https://www.amazon.jobs/",
            appliedDate: "2026-12-05",
            deadline: "2026-12-12",
            followUpDate: "2026-12-17",
            priority: "high",
            notes: "Application submitted. Prepare DSA and core CS subjects.",
            checklist: [],
            history: [
                { stage: "applied", date: "2026-12-05" }
            ],
            createdAt: "2026-12-05T09:15:00"
        },

        {
            id: "app-004",
            company: "Zoho",
            role: "Software Developer",
            stage: "applied",
            jobType: "full-time",
            location: "Chennai, India",
            source: "Referral",
            salary: "₹10–14 LPA",
            jobLink: "https://www.zoho.com/careers/",
            appliedDate: "2026-12-03",
            deadline: "",
            followUpDate: "2026-12-18",
            priority: "medium",
            notes: "Referred by an employee. Waiting for the assessment.",
            checklist: [],
            history: [
                { stage: "applied", date: "2026-12-03" }
            ],
            createdAt: "2026-12-03T14:20:00"
        },


        // INTERVIEW
        {
            id: "app-005",
            company: "Adobe",
            role: "Member of Technical Staff",
            stage: "interview",
            jobType: "full-time",
            location: "Noida, India",
            source: "Naukri",
            salary: "₹15–18 LPA",
            jobLink: "https://careers.adobe.com/",
            appliedDate: "2026-11-25",
            deadline: "2026-12-13",
            followUpDate: "2026-12-16",
            priority: "high",
            notes: "Technical interview scheduled. Revise DSA and DBMS.",
            checklist: [],
            history: [
                { stage: "interview", date: "2026-12-10" }
            ],
            createdAt: "2026-11-25T10:45:00"
        },

        {
            id: "app-006",
            company: "Atlassian",
            role: "Graduate Software Engineer",
            stage: "interview",
            jobType: "full-time",
            location: "Bangalore, India",
            source: "LinkedIn",
            salary: "₹18–24 LPA",
            jobLink: "https://www.atlassian.com/company/careers",
            appliedDate: "2026-11-20",
            deadline: "2026-12-25",
            followUpDate: "",
            priority: "high",
            notes: "Completed online assessment. Preparing for technical rounds.",
            checklist: [],
            history: [
                { stage: "interview", date: "2026-12-12" }
            ],
            createdAt: "2026-11-20T12:00:00"
        },


        // OFFER
        {
            id: "app-007",
            company: "Freshworks",
            role: "Software Engineer",
            stage: "offer",
            jobType: "full-time",
            location: "Chennai, India",
            source: "Referral",
            salary: "₹14–17 LPA",
            jobLink: "https://www.freshworks.com/company/careers/",
            appliedDate: "2026-10-15",
            deadline: "2026-12-15",
            followUpDate: "2026-12-15",
            priority: "high",
            notes: "Received an offer. Review compensation and joining details.",
            checklist: [],
            history: [
                { stage: "offer", date: "2026-12-05" }
            ],
            createdAt: "2026-10-15T09:00:00"
        },

        {
            id: "app-008",
            company: "PayPal",
            role: "Associate Developer",
            stage: "offer",
            jobType: "full-time",
            location: "Bangalore, India",
            source: "Company Website",
            salary: "₹12–16 LPA",
            jobLink: "https://www.paypal.com/us/webapps/mpp/jobs",
            appliedDate: "2026-10-10",
            deadline: "",
            followUpDate: "2026-12-19",
            priority: "medium",
            notes: "Offer received. Comparing role responsibilities and benefits.",
            checklist: [],
            history: [
                { stage: "offer", date: "2026-12-08" }
            ],
            createdAt: "2026-10-10T11:30:00"
        },


        // REJECTED
        {
            id: "app-009",
            company: "Flipkart",
            role: "Software Development Engineer I",
            stage: "rejected",
            jobType: "full-time",
            location: "Bangalore, India",
            source: "LinkedIn",
            salary: "₹12–15 LPA",
            jobLink: "https://www.flipkartcareers.com/",
            appliedDate: "2026-11-01",
            deadline: "",
            followUpDate: "",
            priority: "low",
            notes: "Rejected after the technical assessment.",
            checklist: [],
            history: [
                { stage: "rejected", date: "2026-12-02" }
            ],
            createdAt: "2026-11-01T08:30:00"
        },

        {
            id: "app-010",
            company: "Wipro",
            role: "Project Engineer",
            stage: "rejected",
            jobType: "full-time",
            location: "Chennai, India",
            source: "Naukri",
            salary: "₹6–8 LPA",
            jobLink: "https://careers.wipro.com/",
            appliedDate: "2026-10-20",
            deadline: "",
            followUpDate: "",
            priority: "low",
            notes: "Application rejected after the initial screening.",
            checklist: [],
            history: [
                { stage: "rejected", date: "2026-11-15" }
            ],
            createdAt: "2026-10-20T13:45:00"
        }

    ],


    // Default filter settings
    filters: {
        search: "",
        source: "all",
        priority: "all",
        jobType: "all",
        sort: "newest"
    },


    // Current application theme
    theme: "light"

};
