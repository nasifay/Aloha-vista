import { config } from 'dotenv'
import { getMongoDb } from '@/lib/mongodb'

// Load environment variables
config({ path: '.env' })

// Comprehensive page content data
const pageContentData = {
  // Landing Page Content
  landing: {
    hero: {
      badge: "Experience the Warmth. See the Vista",
      title: "Build Meaningful Business Relationships",
      subtitle: "Join Africa's premier B2B networking platform and unlock exclusive partnership opportunities through curated events and VIP membership.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      videoUrl: "/videos/hero-wave.mp4",
      stats: [
        { value: "10K+", label: "Members", icon: "Users" },
        { value: "500+", label: "Partnerships", icon: "Handshake" },
        { value: "50+", label: "Countries", icon: "Globe" }
      ],
      primaryCTA: {
        text: "Become a Member",
        url: "/membership"
      },
      secondaryCTA: {
        text: "View Events",
        url: "/events"
      }
    },
    'business-stats': {
      title: "Growing African Business Network",
      subtitle: "Join thousands of successful businesses already leveraging our platform",
      stats: [
        { value: "10,000+", label: "Active Members", description: "Growing business community" },
        { value: "500+", label: "Partnerships", description: "Successful collaborations" },
        { value: "50+", label: "Countries", description: "Global reach" },
        { value: "100+", label: "Events", description: "Annual networking events" }
      ]
    },
    'services-grid': {
      title: "Our Services",
      subtitle: "Comprehensive solutions for business growth and networking",
      cards: [
        {
          title: "Business Networking",
          tag: "Premium",
          description: "Connect with industry leaders and decision-makers through exclusive networking events designed for meaningful business relationships.",
          imageUrl: "https://images.unsplash.com/photo-1515183928092-1bb8903a4d86?auto=format&fit=crop&w=600&q=80",
          link: "/membership",
          icon: "Users"
        },
        {
          title: "Event Management",
          tag: "Professional",
          description: "Expertly curated business events, conferences, and workshops that bring together the right people for strategic partnerships.",
          imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
          link: "/events",
          icon: "Calendar"
        },
        {
          title: "Strategic Partnerships",
          tag: "Exclusive",
          description: "Facilitate strategic business partnerships through our extensive network of verified companies and industry leaders.",
          imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=600&q=80",
          link: "/partners",
          icon: "Handshake"
        },
        {
          title: "VIP Membership",
          tag: "Elite",
          description: "Access exclusive benefits, priority event invitations, and premium networking opportunities with our VIP membership program.",
          imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
          link: "/membership",
          icon: "Crown"
        }
      ]
    },
    'value-stack': {
      title: "Why Choose Aloha Vista",
      subtitle: "The premier platform for African business networking and growth",
      cards: [
        {
          title: "Exclusive Network",
          description: "Access to verified business leaders and decision-makers across Africa and beyond",
          icon: "Shield",
          benefits: [
            "Verified business profiles",
            "Executive-level connections",
            "Industry-specific networking",
            "Cross-border opportunities"
          ]
        },
        {
          title: "Curated Events",
          description: "Premium business events designed for meaningful connections and partnerships",
          icon: "Calendar",
          benefits: [
            "Monthly networking events",
            "Annual business conferences",
            "Industry-specific workshops",
            "VIP exclusive gatherings"
          ]
        },
        {
          title: "Growth Opportunities",
          description: "Strategic partnerships and business development opportunities",
          icon: "TrendingUp",
          benefits: [
            "Business matching services",
            "Partnership facilitation",
            "Market expansion support",
            "Investment connections"
          ]
        }
      ]
    },
    'industry-teaser': {
      title: "Empowering African Businesses",
      subtitle: "Join the leading platform for B2B networking and strategic partnerships",
      body: "Aloha Vista is transforming how African businesses connect, collaborate, and grow. Our platform brings together the most innovative companies and influential leaders to create meaningful partnerships that drive economic growth across the continent.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Join Our Network",
        url: "/membership"
      }
    },
    'partner-carousel': {
      title: "Trusted by Industry Leaders Around the Globe",
      subtitle: "Partnering with leading companies and organizations across various industries",
      body: "Join thousands of successful businesses already leveraging our platform for strategic partnerships and growth."
    },
    'trust': {
      title: "Trusted by Leading Businesses",
      subtitle: "Join thousands of successful companies already growing with Aloha Vista",
      stats: [
        { value: "98%", label: "Satisfaction Rate", description: "Member satisfaction" },
        { value: "500+", label: "Success Stories", description: "Partnerships formed" },
        { value: "24/7", label: "Support", description: "Dedicated assistance" }
      ]
    },
    'success-stories': {
      title: "Success Stories",
      subtitle: "How businesses like yours are thriving with Aloha Vista",
      cards: [
        {
          title: "Exceptional Networking",
          description: "Aloha Vista connected us with partners that helped us expand into three new markets. The quality of connections is unmatched.",
          tag: "CEO",
          imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
          benefits: ["Market Expansion", "Quality Connections", "Professional Service"]
        },
        {
          title: "Strategic Growth",
          description: "The events and networking opportunities have been instrumental in our business growth. Highly recommended for serious business leaders.",
          tag: "Founder",
          imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
          benefits: ["Business Growth", "Quality Events", "Great ROI"]
        },
        {
          title: "Premium Platform",
          description: "Finally, a platform that understands African business needs. The connections and opportunities have been transformative.",
          tag: "Director",
          imageUrl: "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=200&q=80",
          benefits: ["African Focus", "Quality Network", "Professional Platform"]
        }
      ]
    },
    'cta': {
      title: "Ready to Grow Your Business?",
      subtitle: "Join thousands of successful businesses already leveraging our platform",
      body: "Take the first step towards meaningful business connections and strategic partnerships. Become part of Africa's premier B2B networking platform today.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Start Your Journey",
        url: "/membership"
      },
      secondaryCTA: {
        text: "Learn More",
        url: "/about"
      }
    }
  },

  // About Us Page Content
  'about-us': {
    hero: {
      title: "About Aloha Vista",
      subtitle: "Empowering African businesses through meaningful connections and strategic partnerships",
      body: "Aloha Vista is Africa's premier B2B networking platform, dedicated to fostering meaningful business relationships and driving economic growth across the continent.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80"
    },
    'vision-mission': {
      title: "Our Vision & Mission",
      subtitle: "Connecting businesses, creating opportunities",
      body: "Our mission is to bridge the gap between African businesses and global opportunities through curated networking events, strategic partnerships, and a comprehensive platform for business growth. Our vision is to become the leading B2B networking platform in Africa, empowering businesses to thrive in the global marketplace.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80"
    },
    'core-values': {
      title: "Core Values",
      subtitle: "The principles that guide everything we do",
      cards: [
        {
          title: "Excellence",
          description: "We strive for excellence in every connection, event, and partnership we facilitate.",
          icon: "Star",
          benefits: ["Quality Assurance", "Professional Standards", "Continuous Improvement"]
        },
        {
          title: "Integrity",
          description: "We build trust through transparency, honesty, and ethical business practices.",
          icon: "Shield",
          benefits: ["Trust Building", "Ethical Practices", "Transparency"]
        },
        {
          title: "Innovation",
          description: "We embrace innovation to create better networking solutions and business opportunities.",
          icon: "Lightbulb",
          benefits: ["Creative Solutions", "Modern Approach", "Forward Thinking"]
        },
        {
          title: "Collaboration",
          description: "We believe strong partnerships drive success and innovation in business.",
          icon: "Users",
          benefits: ["Partnership Building", "Team Work", "Shared Success"]
        }
      ]
    },
    cta: {
      title: "Join Our Network",
      subtitle: "Become part of Africa's premier business community",
      body: "Take the next step in your business journey with Aloha Vista and connect with thousands of verified professionals across Africa.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Become a Member",
        url: "/membership"
      },
      secondaryCTA: {
        text: "Learn More",
        url: "/events"
      }
    }
  },

  // Events Page Content
  events: {
    hero: {
      title: "Business Events & Networking",
      subtitle: "Join exclusive events designed for meaningful business connections",
      body: "Our curated events bring together the right people for strategic partnerships and business growth.",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80"
    },
    'featured-events': {
      title: "Featured Events",
      subtitle: "Don't miss these exclusive networking opportunities",
      cards: [
        {
          title: "Africa Business Summit 2024",
          description: "Annual summit bringing together 500+ business leaders from across Africa and beyond.",
          tag: "Premium",
          imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
          link: "/events/africa-summit-2024",
          benefits: ["500+ Attendees", "Keynote Speakers", "Networking Sessions"]
        },
        {
          title: "Tech Networking Night",
          description: "Monthly gathering for tech entrepreneurs and investors in the African ecosystem.",
          tag: "Monthly",
          imageUrl: "https://images.unsplash.com/photo-1515183928092-1bb8903a4d86?auto=format&fit=crop&w=600&q=80",
          link: "/events/tech-networking",
          benefits: ["Tech Focus", "Investor Meetings", "Startup Pitches"]
        },
        {
          title: "Women in Business Forum",
          description: "Empowering women entrepreneurs through networking and mentorship opportunities.",
          tag: "Empowerment",
          imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
          link: "/events/women-business",
          benefits: ["Women Led", "Mentorship", "Empowerment Focus"]
        }
      ]
    },
    cta: {
      title: "Ready to Join Our Events?",
      subtitle: "Become a member and access exclusive networking opportunities",
      body: "Join thousands of business professionals who are already growing their network through our events.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Become a Member",
        url: "/membership"
      },
      secondaryCTA: {
        text: "View All Events",
        url: "/events"
      }
    }
  },

  // Membership/Investors Page Content
  membership: {
    hero: {
      title: "VIP Investor Membership",
      subtitle: "Join our exclusive network of verified investors and business partners",
      body: "Become part of Africa's premier business network and unlock exclusive partnership opportunities.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80"
    },
    tiers: {
      title: "Investment Tiers",
      subtitle: "Choose the membership level that fits your business needs",
      cards: [
        {
          title: "Professional Membership",
          tag: "Most Popular",
          description: "Perfect for growing businesses and professionals seeking strategic connections.",
          price: "$299/month",
          features: [
            "Access to monthly networking events",
            "Business matching services",
            "Online directory listing",
            "Quarterly business reports"
          ],
          icon: "Users",
          benefits: ["Monthly Events", "Business Matching", "Directory Listing"]
        },
        {
          title: "Premium Membership",
          tag: "Best Value",
          description: "Ideal for established businesses and serious investors.",
          price: "$599/month",
          features: [
            "All Professional benefits",
            "Priority event access",
            "Personalized matching",
            "VIP networking sessions",
            "Annual summit access"
          ],
          icon: "Star",
          benefits: ["Priority Access", "Personal Matching", "VIP Events"]
        },
        {
          title: "Elite Membership",
          tag: "Exclusive",
          description: "For top-tier investors and business leaders seeking premium opportunities.",
          price: "$1,999/month",
          features: [
            "All Premium benefits",
            "Exclusive investor circles",
            "Custom partnership facilitation",
            "One-on-one consultations",
            "Global networking access"
          ],
          icon: "Crown",
          benefits: ["Exclusive Circles", "Custom Facilitation", "Global Access"]
        }
      ]
    },
    cta: {
      title: "Ready to Elevate Your Business?",
      subtitle: "Join our exclusive network of verified professionals",
      body: "Take the next step in your business journey with Africa's premier networking platform.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Apply for Membership",
        url: "/membership"
      },
      secondaryCTA: {
        text: "Learn More",
        url: "/about-us"
      }
    }
  },

  // Partners Page Content
  partners: {
    hero: {
      title: "Strategic Partners",
      subtitle: "Building strong partnerships for mutual growth and success",
      body: "Partner with us to create meaningful business opportunities and expand your network.",
      imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=1920&q=80"
    },
    'partnership-types': {
      title: "Partnership Types",
      subtitle: "Different ways to partner with us",
      cards: [
        {
          title: "Corporate Partnerships",
          description: "Strategic alliances with established companies for market expansion and joint ventures.",
          tag: "Corporate",
          imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
          link: "/partners/corporate",
          benefits: ["Market Expansion", "Joint Ventures", "Brand Visibility"]
        },
        {
          title: "Investor Partnerships",
          description: "Connect with venture capitalists and investment funds seeking qualified opportunities.",
          tag: "Investment",
          imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
          link: "/partners/investors",
          benefits: ["Investment Access", "Deal Flow", "Due Diligence Support"]
        },
        {
          title: "International Partners",
          description: "Cross-border collaboration opportunities for global market entry and expansion.",
          tag: "Global",
          imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=600&q=80",
          link: "/partners/international",
          benefits: ["Global Access", "Trade Support", "Cultural Exchange"]
        }
      ]
    },
    'partner-benefits': {
      title: "Partner Benefits",
      subtitle: "Why partner with Aloha Vista",
      cards: [
        {
          title: "Access to Premium Network",
          description: "Connect with verified business leaders, investors, and decision-makers across Africa.",
          icon: "Users",
          benefits: ["Verified Members", "Quality Network", "Strategic Connections"]
        },
        {
          title: "Brand Visibility",
          description: "Increase your brand exposure through our events, platforms, and marketing channels.",
          icon: "Eye",
          benefits: ["Event Sponsorship", "Digital Presence", "Brand Recognition"]
        },
        {
          title: "Business Opportunities",
          description: "Access qualified leads, investment opportunities, and potential business partnerships.",
          icon: "Target",
          benefits: ["Qualified Leads", "Investment Deals", "Partnership Matching"]
        }
      ]
    },
    'success-stories': {
      title: "Success Stories",
      subtitle: "Real partnerships, real results",
      cards: [
        {
          title: "TechBridge Solutions",
          description: "Partnered with us to expand their B2B software solutions to 5 new African markets.",
          tag: "Technology",
          imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80",
          benefits: ["5 New Markets", "200+ New Clients", "45% Growth"]
        },
        {
          title: "Global Logistics Co.",
          description: "Formed strategic partnerships through our network that doubled their shipping routes.",
          tag: "Logistics",
          imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80",
          benefits: ["2x Routes", "New Partnerships", "30% Revenue Growth"]
        },
        {
          title: "Africa Trade Initiative",
          description: "Connected with government partners and investors to launch their trade facilitation platform.",
          tag: "Trade",
          imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80",
          benefits: ["Government Partners", "Platform Launch", "50+ Countries"]
        }
      ]
    },
    cta: {
      title: "Ready to Partner With Us?",
      subtitle: "Join our network of strategic partners",
      body: "Explore partnership opportunities and take your business to the next level with Aloha Vista.",
      imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Become a Partner",
        url: "/partners"
      },
      secondaryCTA: {
        text: "Learn More",
        url: "/contact"
      }
    }
  },

  // Contact Page Content
  contact: {
    hero: {
      title: "Get in Touch",
      subtitle: "We're here to help you grow your business",
      body: "Reach out to our team for any questions about membership, events, partnerships, or general inquiries.",
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=80"
    },
    'contact-form-header': {
      title: "Send Us a Message",
      subtitle: "We'll get back to you within 24 hours",
      body: "Fill out the form below and we'll respond to your inquiry as soon as possible.",
      primaryCTA: {
        text: "Send Message",
        url: "#"
      }
    },
    'contact-info': {
      title: "Contact Information",
      subtitle: "Multiple ways to reach us",
      cards: [
        {
          title: "Email",
          description: "Send us an email for general inquiries and partnership opportunities.",
          icon: "Mail",
          value: "info@alohavista.com",
          benefits: ["24/7 Support", "Quick Response", "Professional Service"]
        },
        {
          title: "Phone",
          description: "Call us for immediate assistance and urgent matters.",
          icon: "Phone",
          value: "+251 911 234 567",
          benefits: ["Direct Support", "Urgent Matters", "Personal Assistance"]
        },
        {
          title: "Office",
          description: "Visit our headquarters for in-person meetings and consultations.",
          icon: "MapPin",
          value: "Bole, Addis Ababa, Ethiopia",
          benefits: ["In-Person Meetings", "Consultations", "Local Support"]
        }
      ]
    },
    cta: {
      title: "Ready to Connect?",
      subtitle: "Join our business network today",
      body: "Take the first step towards meaningful business connections and strategic partnerships.",
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=80",
      primaryCTA: {
        text: "Become a Member",
        url: "/membership"
      },
      secondaryCTA: {
        text: "View Events",
        url: "/events"
      }
    }
  }
}

// Partner data
const partnerData = [
  {
    name: "TechBridge Solutions",
    description: "Leading technology consulting firm",
    imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80",
    website: "https://techbridge.example.com",
    industry: "Technology"
  },
  {
    name: "Apex Capital Group",
    description: "Investment and financial services",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80",
    website: "https://apexcapital.example.com",
    industry: "Finance"
  },
  {
    name: "Meridian Ventures",
    description: "Strategic business consulting",
    imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80",
    website: "https://meridian.example.com",
    industry: "Consulting"
  },
  {
    name: "Global Trade Hub",
    description: "International trade facilitation",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80",
    website: "https://globaltrade.example.com",
    industry: "Trade"
  },
  {
    name: "Innovation Labs",
    description: "Research and development",
    imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=300&q=80",
    website: "https://innovationlabs.example.com",
    industry: "R&D"
  }
]

// Testimonial data
const testimonialData = [
  {
    name: "John Smith",
    position: "CEO",
    company: "TechBridge Solutions",
    content: "Aloha Vista has been instrumental in expanding our business network across Africa. The quality of connections and events is exceptional.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    featured: true
  },
  {
    name: "Sarah Johnson",
    position: "Founder",
    company: "Innovation Labs",
    content: "The platform has opened doors to partnerships we never thought possible. Highly recommended for serious business leaders.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=200&q=80",
    featured: true
  },
  {
    name: "Michael Chen",
    position: "Director",
    company: "Global Trade Hub",
    content: "Professional, efficient, and results-driven. Aloha Vista delivers on its promise of meaningful business connections.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    featured: false
  }
]

// Sample membership data
const membershipData = [
  {
    companyName: "TechBridge Solutions",
    contactName: "John Smith",
    fullName: "John Smith",
    jobTitle: "CEO",
    email: "john@techbridge.example.com",
    phone: "+254123456789",
    country: "Kenya",
    nationality: "Kenyan",
    businessType: "Technology",
    yearsInBusiness: "5-10 years",
    companySize: "51-100 employees",
    website: "https://techbridge.example.com",
    industry: "Technology",
    bio: "Leading technology consulting firm specializing in digital transformation.",
    interests: "Technology partnerships, innovation, digital solutions",
    interestAreas: ["Technology", "Innovation", "Digital Transformation"],
    eventPreferences: ["Networking Events", "Tech Summits", "Workshops"],
    lookingFor: "Strategic partnerships, technology collaborations",
    keyMarkets: "East Africa, West Africa",
    tier: "VIP",
    status: "active",
    applicationId: "A1B2C3D4",
    professionalPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    portfolio: "https://techbridge.example.com/portfolio",
    directoryConsent: true,
    agreementSignature: "John Smith",
    agreementDate: new Date().toISOString()
  },
  {
    companyName: "Apex Capital Group",
    contactName: "Sarah Johnson",
    fullName: "Sarah Johnson",
    jobTitle: "Managing Director",
    email: "sarah@apexcapital.example.com",
    phone: "+254987654321",
    country: "Nigeria",
    nationality: "Nigerian",
    businessType: "Finance",
    yearsInBusiness: "10+ years",
    companySize: "100+ employees",
    website: "https://apexcapital.example.com",
    industry: "Finance",
    bio: "Premier investment and financial services company.",
    interests: "Investment opportunities, financial partnerships",
    interestAreas: ["Finance", "Investment", "Banking"],
    eventPreferences: ["Investment Forums", "Networking Events", "Conferences"],
    lookingFor: "Investment opportunities, financial partnerships",
    keyMarkets: "West Africa, North Africa",
    tier: "VIP",
    status: "active",
    applicationId: "E5F6G7H8",
    professionalPhoto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=200&q=80",
    portfolio: "https://apexcapital.example.com/portfolio",
    directoryConsent: true,
    agreementSignature: "Sarah Johnson",
    agreementDate: new Date().toISOString()
  }
]

async function seedPageContent() {
  try {
    const db = await getMongoDb()
    
    console.log('🌱 Starting to seed page content...')
    
    // Clear existing content
    await db.collection('pageContent').deleteMany({})
    console.log('🗑️ Cleared existing page content')
    
    // Seed page content
    for (const [pageSlug, sections] of Object.entries(pageContentData)) {
      for (const [sectionId, content] of Object.entries(sections)) {
        await db.collection('pageContent').insertOne({
          pageSlug,
          sectionId,
          content,
          updatedAt: new Date(),
          createdAt: new Date()
        })
      }
    }
    console.log('📝 Seeded page content for all pages')
    
    // Seed partners
    await db.collection('partners').deleteMany({})
    for (const partner of partnerData) {
      await db.collection('partners').insertOne({
        ...partner,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }
    console.log('🤝 Seeded partner data')
    
    // Seed testimonials
    await db.collection('testimonials').deleteMany({})
    for (const testimonial of testimonialData) {
      await db.collection('testimonials').insertOne({
        ...testimonial,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }
    console.log('💬 Seeded testimonial data')
    
    // Seed memberships
    await db.collection('memberships').deleteMany({})
    for (const membership of membershipData) {
      await db.collection('memberships').insertOne({
        ...membership,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }
    console.log('👥 Seeded membership data')
    
    console.log('✅ Database seeding completed successfully!')
    console.log('📊 Summary:')
    console.log(`   - Page Content: ${Object.keys(pageContentData).length} pages`)
    console.log(`   - Partners: ${partnerData.length} partners`)
    console.log(`   - Testimonials: ${testimonialData.length} testimonials`)
    console.log(`   - Memberships: ${membershipData.length} memberships`)
    
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run the seeding function
if (require.main === module) {
  seedPageContent()
    .then(() => {
      console.log('🎉 Seeding completed!')
      process.exit(0)
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error)
      process.exit(1)
    })
}

export { seedPageContent }
