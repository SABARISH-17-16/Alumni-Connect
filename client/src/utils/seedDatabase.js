import { collection, addDoc } from "firebase/firestore"; 
import { db } from "../services/firebase";

const firstNames = ["Arjun", "Deepika", "Rohan", "Sanjana", "Karthik", "Ananya", "Vikram", "Ishita", "Siddharth", "Meera", "Gautam", "Pooja", "Varun", "Kavya", "Aditya", "Neha", "Rishi", "Divya", "Sameer", "Tara", "Akash", "Shreya", "Nikhil"];
const lastNames = ["Nair", "Iyer", "Reddy", "Sharma", "Verma", "Patel", "Gupta", "Deshmukh", "Chopra", "Malhotra", "Joshi", "Menon", "Kulkarni", "Bose", "Ranganathan"];
const techCompanies = ["Google", "Microsoft", "Amazon", "Tesla", "Zoho", "Freshworks", "Atlassian", "Adobe", "Intel", "Salesforce", "Swiggy", "Zomato"];
const positions = ["Senior Frontend Developer", "Backend Architect", "Product Manager", "SDE-2", "Data Scientist", "UI/UX Lead", "Cloud Engineer"];
const skillSets = [["React", "Node.js", "Python"], ["AWS", "Java", "Spring Boot"], ["TypeScript", "Next.js", "GraphQL"], ["Docker", "Kubernetes", "Go"], ["Figma", "React", "CSS"]];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const seedHighQualityData = async (collegeName) => {
  console.log(`🚀 Seeding 20 alumni, 3 jobs, and 2 startups for ${collegeName}...`);
  const seededAlumni = [];

  // 1. Generate 20 Alumni (16 Verified, 4 Unverified)
  for (let i = 0; i < 20; i++) {
    const isVerified = i < 16; 
    const fullName = `${firstNames[i % firstNames.length]} ${getRandom(lastNames)}`;
    
    const alumniData = {
      name: fullName,
      email: `${firstNames[i % firstNames.length].toLowerCase()}.${Math.floor(Math.random()*99)}@gmail.com`,
      role: "alumni",
      collegeName: collegeName, // Standardized field
      company: getRandom(techCompanies),
      jobTitle: getRandom(positions),
      experience: `${Math.floor(Math.random() * 8) + 1} Years Exp.`,
      skills: getRandom(skillSets),
      isVerified: isVerified,
      createdAt: new Date()
    };

    const docRef = await addDoc(collection(db, "users"), alumniData);
    seededAlumni.push({ id: docRef.id, ...alumniData });
  }

  // 2. Generate 2 Startups
  for (let i = 0; i < 2; i++) {
    const founder = getRandom(seededAlumni);
    await addDoc(collection(db, "startups"), {
      name: `${founder.name.split(' ')[0]} Labs`,
      founder: founder.name,
      collegeName: collegeName, // Fixed from 'college'
      industry: "DeepTech / AI",
      description: "Building next-gen campus infrastructure.",
      deal: "Free Mentorship for Batch of 2026",
      hiring: true
    });
  }

  // 3. Generate 3 Jobs
  for (let i = 0; i < 3; i++) {
    const poster = getRandom(seededAlumni);
    await addDoc(collection(db, "jobs"), {
      title: getRandom(positions),
      company: poster.company,
      postedBy: poster.name,
      collegeName: collegeName, // Fixed from 'college'
      description: `Referral available for ${collegeName} juniors.`,
      type: "Full-time",
      createdAt: new Date()
    });
  }

  alert(`✅ Successfully added 20 alumni, 2 startups, and 3 jobs to ${collegeName}!`);
};