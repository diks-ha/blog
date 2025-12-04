
const blogData = [
    {
        title: "10 Best Fitness Tips for Beginners",
        content: "Starting your fitness journey can feel overwhelming. In this blog, we break down the most important steps...",
        category: "Fitness",
        tags: ["fitness", "beginners", "gym"],
        image: "https://images.unsplash.com/photo-1594737625785-c5c5c68ae94b",
        author: "Admin"
    },
    {
        title: "Healthy Meal Prep Ideas for Busy Students",
        content: "Meal prepping saves time and ensures healthy eating. Here are simple, budget-friendly ideas...",
        category: "Health",
        tags: ["health", "meal prep", "students"],
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
        author: "Admin"
    },
    {
        title: "Top 5 Outdoor Sports to Improve Stamina",
        content: "Outdoor sports are a fun way to increase stamina. Here are our top 5 picks...",
        category: "Sports",
        tags: ["sports", "outdoor", "stamina"],
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d",
        author: "Admin"
    },
    {
        title: "Yoga for Mental Health: A Complete Guide",
        content: "Yoga has proven benefits for mental peace. Here is a complete beginner's guide...",
        category: "Yoga",
        tags: ["yoga", "mental health", "relaxation"],
        image: "https://images.unsplash.com/photo-1554344054-3484473f0437",
        author: "Admin"
    },
    {
        title: "How to Build Muscle Without Supplements",
        content: "Supplements aren’t necessary to build muscle. Follow these science-backed methods...",
        category: "Fitness",
        tags: ["fitness", "muscle building"],
        image: "https://images.unsplash.com/photo-1594737625785-c5c5c68ae94b",
        author: "Admin"
    },
    {
        title: "Running: The Ultimate Guide for All Ages",
        content: "Running helps improve stamina and heart health. Here’s how to start...",
        category: "Sports",
        tags: ["sports", "running"],
        image: "https://images.unsplash.com/photo-1534351590666-13e3e87d8e2a",
        author: "Admin"
    },
    {
        title: "Best Budget Gym Equipment for Home",
        content: "You don’t need an expensive gym setup. Here’s the best affordable equipment...",
        category: "Fitness",
        tags: ["fitness", "home gym"],
        image: "https://images.unsplash.com/photo-1599403891484-44d61b6f8bbb",
        author: "Admin"
    },
    {
        title: "Cardio vs Weight Training — Which Is Better?",
        content: "People often confuse whether to choose cardio or strength training. Here’s the truth...",
        category: "Fitness",
        tags: ["cardio", "weight training"],
        image: "https://images.unsplash.com/photo-1599058917212-d750089bc07f",
        author: "Admin"
    },
    {
        title: "How to Stay Motivated for Workouts",
        content: "Staying consistent with workouts is tough. Here are motivation strategies...",
        category: "Motivation",
        tags: ["motivation", "fitness"],
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
        author: "Admin"
    },
    {
        title: "Morning Yoga Routine for Flexibility",
        content: "Start your day with these simple yoga poses to improve flexibility...",
        category: "Yoga",
        tags: ["yoga", "flexibility"],
        image: "https://images.unsplash.com/photo-1594737625785-c5c5c68ae94b",
        author: "Admin"
    },
    {
        title: "5 Best Sports Shoes for Daily Running",
        content: "Choosing the right running shoes is important. Here are the top picks...",
        category: "Sports",
        tags: ["shoes", "running"],
        image: "https://images.unsplash.com/photo-1513105737059-ff0cf0580b1a",
        author: "Admin"
    },
    {
        title: "Healthy Snacks That Improve Concentration",
        content: "What you eat directly affects your brain. These snacks boost focus...",
        category: "Health",
        tags: ["health", "snacks"],
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
        author: "Admin"
    },
    {
        title: "How to Train for Your First 5K Marathon",
        content: "A simple plan to train for your first marathon...",
        category: "Sports",
        tags: ["training", "marathon"],
        image: "https://images.unsplash.com/photo-1483721310020-03333e577078",
        author: "Admin"
    },
    {
        title: "5 Quick Workouts for Busy People",
        content: "Short on time? Try these 5 quick exercises...",
        category: "Fitness",
        tags: ["workout", "quick"],
        image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
        author: "Admin"
    },
    {
        title: "Why Stretching Is Important Before Exercise",
        content: "Stretching prevents injury and increases performance...",
        category: "Fitness",
        tags: ["stretching", "warm-up"],
        image: "https://images.unsplash.com/photo-1594737625785-c5c5c68ae94b",
        author: "Admin"
    },
    {
        title: "The Science Behind Hydration",
        content: "Water is essential for exercise. Here’s why hydration matters...",
        category: "Health",
        tags: ["hydration", "health"],
        image: "https://images.unsplash.com/photo-1526403229833-28a0101e67f3",
        author: "Admin"
    },
    {
        title: "Zumba — Fun Way to Burn Calories",
        content: "Zumba is a fun dance workout that burns calories quickly...",
        category: "Dance",
        tags: ["zumba", "dance"],
        image: "https://images.unsplash.com/photo-1551989134-20f23018fdee",
        author: "Admin"
    },
    {
        title: "Cycling for Weight Loss",
        content: "Cycling strengthens muscles and burns fat. Here’s how...",
        category: "Sports",
        tags: ["cycling", "weight loss"],
        image: "https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62",
        author: "Admin"
    },
    {
        title: "Strength Training for Women",
        content: "Women can and should lift weights. Here’s a complete guide...",
        category: "Fitness",
        tags: ["women", "strength training"],
        image: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1",
        author: "Admin"
    },
    {
        title: "Best Outdoor Activities During Winter",
        content: "Stay active during winter by trying these outdoor activities...",
        category: "Lifestyle",
        tags: ["winter", "outdoor"],
        image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b",
        author: "Admin"
    },
    {
        title: "Top 10 Emerging Technologies in 2025",
        content: "Technology is evolving rapidly. Here are the top trends to watch in 2025...",
        category: "Technology",
        tags: ["technology", "trends", "2025"],
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
        author: "Admin"
    },
    {
        title: "Beginner’s Guide to JavaScript — Start Coding Today",
        content: "JavaScript is the most popular language for web development. Here's how to start...",
        category: "Coding",
        tags: ["javascript", "coding", "web development"],
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
        author: "Admin"
    },
    {
        title: "AI Tools That Make Your Work 10x Faster",
        content: "Artificial Intelligence tools can boost productivity. Here are the best ones...",
        category: "AI",
        tags: ["ai", "productivity", "tools"],
        image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb",
        author: "Admin"
    },
    {
        title: "Daily Habits to Improve Your Lifestyle in 2025",
        content: "Small lifestyle changes make a huge difference. Here are habits to adopt...",
        category: "Lifestyle",
        tags: ["lifestyle", "habits", "self improvement"],
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
        author: "Admin"
    },
    {
        title: "How ChatGPT Works — Simple Explanation",
        content: "Large language models are changing the world. Here’s how they actually work...",
        category: "AI",
        tags: ["chatgpt", "ai", "llm"],
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
        author: "Admin"
    },
    {
        title: "Top 5 Programming Languages to Learn in 2025",
        content: "Programming evolves every year. These languages will dominate 2025...",
        category: "Coding",
        tags: ["programming", "languages", "coding"],
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
        author: "Admin"
    },
    {
        title: "The Future of Smartphones: What’s Coming Next?",
        content: "Foldables, AI integration, and satellite connectivity—here’s what’s next...",
        category: "Technology",
        tags: ["smartphones", "technology", "future"],
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5",
        author: "Admin"
    },
    {
        title: "How to Stay Consistent While Learning to Code",
        content: "Consistency is key when learning to code. Here are practical tips...",
        category: "Coding",
        tags: ["coding", "motivation", "learning"],
        image: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a1",
        author: "Admin"
    },
    {
        title: "Best AI Chrome Extensions for Students",
        content: "Students can save time and increase productivity using these AI tools...",
        category: "Education",
        tags: ["ai", "education", "students"],
        image: "https://images.unsplash.com/photo-1581092334607-7c61a8987e82",
        author: "Admin"
    },
    {
        title: "How to Create a Balanced Study Routine",
        content: "A well-structured study routine improves academic performance...",
        category: "Education",
        tags: ["study", "education", "routine"],
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
        author: "Admin"
    },
    {
        title: "Why Cybersecurity Matters More Than Ever",
        content: "Cyber threats are increasing. Here’s why cybersecurity is essential...",
        category: "Technology",
        tags: ["cybersecurity", "technology", "security"],
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
        author: "Admin"
    },
    {
        title: "10 Coding Projects Every Beginner Should Try",
        content: "Build your skills with these beginner-friendly project ideas...",
        category: "Coding",
        tags: ["coding", "projects", "beginners"],
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
        author: "Admin"
    },
    {
        title: "AI in Healthcare — Revolutionizing the Future",
        content: "Artificial Intelligence is transforming healthcare with early diagnosis...",
        category: "AI",
        tags: ["ai", "healthcare"],
        image: "https://images.unsplash.com/photo-1581091870627-3b5c02e7a4df",
        author: "Admin"
    },
    {
        title: "Minimalist Lifestyle — How to Start",
        content: "Minimalism helps reduce stress and increase focus. Here’s how to begin...",
        category: "Lifestyle",
        tags: ["lifestyle", "minimalism"],
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        author: "Admin"
    },
    {
        title: "Roadmap to Become a Full-Stack Developer",
        content: "Full-stack development is in high demand. Here’s a complete roadmap...",
        category: "Coding",
        tags: ["fullstack", "coding", "developer"],
        image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
        author: "Admin"
    },
    {
        title: "How AI Will Change Jobs in the Next 10 Years",
        content: "Automation and AI are redefining careers. Here's what to expect...",
        category: "AI",
        tags: ["ai", "future", "jobs"],
        image: "https://images.unsplash.com/photo-1589810264340-7886c8e20df2",
        author: "Admin"
    },
    {
        title: "Tech Gadgets Every Student Should Have",
        content: "These must-have gadgets can make student life easier...",
        category: "Technology",
        tags: ["gadgets", "students", "tech"],
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
        author: "Admin"
    },
    {
        title: "Best Study Techniques Backed by Science",
        content: "Science-backed strategies to study smarter, not harder...",
        category: "Education",
        tags: ["study", "education", "science"],
        image: "https://images.unsplash.com/photo-1588072432836-e10032774350",
        author: "Admin"
    },
    {
        title: "How to Improve Work-Life Balance in College",
        content: "Managing academics, hobbies, and social life is tough. Here’s how to balance...",
        category: "Lifestyle",
        tags: ["lifestyle", "college", "balance"],
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
        author: "Admin"
    },
    {
        title: "Why Learning Python Is a Game Changer",
        content: "Python is the easiest and most powerful language to start with...",
        category: "Coding",
        tags: ["python", "coding", "learning"],
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
        author: "Admin"
    }
];
export default blogData;