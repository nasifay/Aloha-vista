import { createMemberStory } from '../src/lib/member-stories.js'

const sampleMemberStories = [
  {
    kind: 'text',
    memberName: 'Sarah Chen',
    membershipType: 'CEO',
    company: 'TechBridge Solutions',
    storyTitle: 'Exceptional Networking',
    story: 'Aloha Vista connected us with partners that helped us expand into three new markets. The quality of connections is unmatched.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=200&q=80',
    featured: true
  },
  {
    kind: 'text',
    memberName: 'Marcus Williams',
    membershipType: 'Managing Director',
    company: 'Apex Capital Group',
    storyTitle: 'Quality Connections',
    story: 'The quality of professionals in this network is unmatched. Every event I\'ve attended has led to meaningful conversations and, more importantly, real business outcomes.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    featured: true
  },
  {
    kind: 'text',
    memberName: 'Amara Okonkwo',
    membershipType: 'Founder',
    company: 'Meridian Ventures',
    storyTitle: 'Rapid Growth',
    story: 'From our first event to closing a seven-figure partnership deal — Aloha Vista compressed what would have taken years of cold outreach into just six months.',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    featured: true
  }
]

async function seedMemberStories() {
  console.log('🌱 Seeding member stories...')
  
  try {
    for (const story of sampleMemberStories) {
      await createMemberStory(story)
      console.log(`✅ Created member story: ${story.memberName}`)
    }
    
    console.log('🎉 Member stories seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding member stories:', error)
    process.exit(1)
  }
}

seedMemberStories()
