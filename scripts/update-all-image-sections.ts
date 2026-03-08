import { config } from 'dotenv'
import { getMongoDb } from '@/lib/mongodb'

// Load environment variables
config({ path: '.env' })

// All sections that need image support
const sectionsToUpdate = [
  // Landing Page Hero
  {
    pageSlug: 'landing',
    sectionId: 'hero',
    content: {
      badge: "Experience the Warmth. See the Vista",
      title: "Build Meaningful Business Relationships",
      subtitle: "Join Africa's premier B2B networking platform and unlock exclusive partnership opportunities through curated events and VIP membership.",
      imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1920&q=80",
      videoUrl: "",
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
    }
  },
  // Events Page Hero
  {
    pageSlug: 'events',
    sectionId: 'hero',
    content: {
      title: "Exclusive Networking Events",
      subtitle: "Connect with industry leaders and decision-makers at our curated B2B events across Africa",
      body: "Join us for high-impact networking events designed to foster meaningful business relationships and strategic partnerships.",
      imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1920&q=80"
    }
  },
  // Membership Page Hero
  {
    pageSlug: 'membership',
    sectionId: 'hero',
    content: {
      title: "Premium Membership",
      subtitle: "Unlock exclusive access to Africa's elite business network and partnership opportunities",
      body: "Elevate your business journey with premium membership benefits including exclusive events, priority partnerships, and VIP networking.",
      imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80"
    }
  },
  // About Page Hero
  {
    pageSlug: 'about-us',
    sectionId: 'hero',
    content: {
      title: "About Aloha Vista",
      subtitle: "Empowering African businesses through strategic networking and meaningful partnerships",
      body: "We are dedicated to creating exceptional business networking experiences that connect visionaries, innovators, and leaders across Africa.",
      imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80"
    }
  },
  // Partners Page Hero
  {
    pageSlug: 'partners',
    sectionId: 'hero',
    content: {
      title: "Strategic Partners",
      subtitle: "Building strong partnerships for mutual growth and success",
      body: "Partner with us to create meaningful business opportunities and expand your network across Africa and beyond.",
      imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=1920&q=80"
    }
  },
  // Contact Page Hero
  {
    pageSlug: 'contact',
    sectionId: 'hero',
    content: {
      title: "Get in Touch",
      subtitle: "Connect with us to explore partnership opportunities and networking solutions",
      body: "Reach out to our team to learn more about how Aloha Vista can help your business grow through strategic networking.",
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=80"
    }
  },
  // Services Grid
  {
    pageSlug: 'landing',
    sectionId: 'services-grid',
    content: {
      title: "Our Services",
      subtitle: "Comprehensive solutions for business growth and networking",
      cards: [
        {
          title: "Business Networking",
          tag: "Premium",
          description: "Connect with industry leaders and decision-makers through exclusive networking events designed for meaningful business relationships.",
          imageUrl: "https://images.unsplash.com/photo-1515183928092-1bb8903a4d86?auto=format&fit=crop&w=600&q=80",
          link: "/membership",
          benefits: ["Exclusive events", "VIP connections", "Priority access"]
        },
        {
          title: "Partnership Matching",
          tag: "Strategic",
          description: "AI-powered matching system that connects you with the most compatible business partners based on your goals and values.",
          imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=600&q=80",
          link: "/partners",
          benefits: ["AI matching", "Verified partners", "Success tracking"]
        },
        {
          title: "Event Management",
          tag: "Professional",
          description: "End-to-end event planning and management for corporate networking events, conferences, and business meetings.",
          imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
          link: "/events",
          benefits: ["Professional planning", "Premium venues", "Guest management"]
        }
      ]
    }
  },
  // Trust Section
  {
    pageSlug: 'landing',
    sectionId: 'trust',
    content: {
      title: "Trust & Security",
      subtitle: "Your business relationships are protected with our verified network and secure platform",
      cards: [
        {
          title: "Verified Members",
          description: "All members undergo thorough verification process to ensure authenticity and credibility.",
          imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=600&q=80",
          benefits: ["Identity verification", "Business validation", "Background checks"]
        },
        {
          title: "Secure Platform",
          description: "Enterprise-grade security measures to protect your data and communications.",
          imageUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=600&q=80",
          benefits: ["Data encryption", "Secure messaging", "Privacy protection"]
        },
        {
          title: "Quality Assurance",
          description: "Continuous monitoring and quality checks to maintain the highest standards of business networking.",
          imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
          benefits: ["Regular audits", "Quality control", "Member feedback"]
        }
      ]
    }
  },
  // Value Stack
  {
    pageSlug: 'landing',
    sectionId: 'value-stack',
    content: {
      title: "Strategic Networking Benefits",
      subtitle: "Unlock exclusive advantages through our premium business network",
      imageUrl: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Business partnership meeting",
      features: [
        {
          title: "Exclusive Access",
          description: "Connect with verified business leaders and decision-makers across Africa"
        },
        {
          title: "Strategic Partnerships",
          description: "Form meaningful business relationships that drive growth and innovation"
        },
        {
          title: "Premium Events",
          description: "Attend curated networking events designed for maximum business impact"
        }
      ]
    }
  }
]

async function updateAllImageSections() {
  try {
    console.log('Connecting to database...')
    const db = await getMongoDb()
    
    console.log('Updating all image sections...')
    
    for (const section of sectionsToUpdate) {
      console.log(`\n--- Updating ${section.pageSlug}/${section.sectionId} ---`)
      
      const result = await db.collection('pageContent').updateOne(
        { 
          pageSlug: section.pageSlug, 
          sectionId: section.sectionId 
        },
        { 
          $set: section 
        },
        { upsert: true }
      )
      
      if (result.upsertedId) {
        console.log(`✅ Created new section with ID: ${result.upsertedId}`)
      } else {
        console.log(`✅ Updated section successfully`)
      }
    }
    
    console.log('\n🎉 All image sections updated successfully!')
    console.log('✅ Hero sections (all pages)')
    console.log('✅ Professional Networking Services (landing page)')
    console.log('✅ Trust & Security (landing page)')
    console.log('✅ Value Stack (landing page)')
    
  } catch (error) {
    console.error('❌ Error updating sections:', error)
  } finally {
    process.exit(0)
  }
}

updateAllImageSections()
