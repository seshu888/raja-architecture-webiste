// Centralized projects data file
// Add new projects here - they will automatically appear in the Projects section

export const projectsData = {
  1: {
    id: 1,
    title: "Modern Residential Complex",
    location: "Downtown Metropolitan",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    description: "A contemporary residential complex featuring sustainable design principles.",
    detailedDescription: "A contemporary residential complex featuring sustainable design principles and modern living spaces.",
    details: [
      "Sustainable design with LEED certification",
      "Mixed-use development with retail and residential",
      "Green spaces and rooftop gardens",
      "Smart home technology integration",
      "Energy-efficient building systems"
    ],
    area: "45,000 sq ft",
    client: "Metropolitan Developers",
    status: "Completed",
    category: "Residential"
  },
  2: {
    id: 2,
    title: "Corporate Headquarters",
    location: "Business District",
    year: "2022",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800",
    description: "A state-of-the-art corporate building with innovative workspace design.",
    detailedDescription: "A state-of-the-art corporate building with innovative workspace design and sustainable features.",
    details: [
      "Open-plan collaborative workspaces",
      "Natural light optimization",
      "Green building materials",
      "Advanced HVAC systems",
      "Executive suites and conference facilities"
    ],
    area: "120,000 sq ft",
    client: "Tech Innovations Inc.",
    status: "Completed",
    category: "Commercial"
  },
  3: {
    id: 3,
    title: "Cultural Center",
    location: "Historic Quarter",
    year: "2023",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800",
    description: "A modern cultural center that blends contemporary design with local heritage.",
    detailedDescription: "A modern cultural center that blends contemporary design with local heritage and traditions.",
    details: [
      "Multi-purpose performance spaces",
      "Art galleries and exhibition halls",
      "Community gathering areas",
      "Preservation of historic elements",
      "Interactive digital installations"
    ],
    area: "28,000 sq ft",
    client: "City Cultural Board",
    status: "Completed",
    category: "Cultural"
  },
  4: {
    id: 4,
    title: "Luxury Hotel Resort",
    location: "Coastal Region",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    description: "An exclusive resort featuring seamless integration with natural landscape.",
    detailedDescription: "An exclusive resort featuring seamless integration with natural landscape and premium amenities.",
    details: [
      "Ocean-view suites and villas",
      "Sustainable coastal design",
      "World-class spa and wellness facilities",
      "Fine dining restaurants",
      "Eco-friendly resort operations"
    ],
    area: "85,000 sq ft",
    client: "Luxury Hospitality Group",
    status: "In Progress",
    category: "Hospitality"
  },
  5: {
    id: 5,
    title: "Educational Campus",
    location: "University District",
    year: "2023",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
    description: "A forward-thinking educational facility designed for collaborative learning.",
    detailedDescription: "A forward-thinking educational facility designed for collaborative learning and innovation.",
    details: [
      "Flexible learning spaces",
      "Research laboratories",
      "Student common areas",
      "Sustainable campus design",
      "Technology-integrated classrooms"
    ],
    area: "150,000 sq ft",
    client: "State University System",
    status: "Completed",
    category: "Educational"
  },
  6: {
    id: 6,
    title: "Medical Facility",
    location: "Healthcare District",
    year: "2024",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    description: "A cutting-edge medical facility combining functionality with healing architecture.",
    detailedDescription: "A cutting-edge medical facility combining functionality with healing architecture principles.",
    details: [
      "Advanced surgical suites",
      "Patient-centered design",
      "Natural healing environments",
      "State-of-the-art medical equipment integration",
      "Accessibility and universal design"
    ],
    area: "95,000 sq ft",
    client: "Regional Health System",
    status: "In Progress",
    category: "Healthcare"
  },
};

// Helper function to get all projects as an array
export const getAllProjects = () => {
  return Object.values(projectsData).sort((a, b) => {
    // Sort by year (newest first), then by id
    if (b.year !== a.year) {
      return b.year.localeCompare(a.year);
    }
    return b.id - a.id;
  });
};

// Helper function to get project by ID
export const getProjectById = (id) => {
  return projectsData[id];
};

// Helper function to get projects by category
export const getProjectsByCategory = (category) => {
  return getAllProjects().filter(project => project.category === category);
};

// Helper function to get all categories
export const getAllCategories = () => {
  const categories = new Set();
  Object.values(projectsData).forEach(project => {
    categories.add(project.category);
  });
  return Array.from(categories).sort();
};

