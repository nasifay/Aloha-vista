import { createSocialMediaLink } from '../src/lib/social-media.js'

async function seedSocialMediaLinks() {
  console.log('Seeding social media links...')

  try {
    // Clear existing links (optional - uncomment if you want to start fresh)
    // const { deleteSocialMediaLink } = await import('../src/lib/social-media.js')
    // const existingLinks = await listSocialMediaLinks()
    // for (const link of existingLinks) {
    //   await deleteSocialMediaLink(link._id.toString())
    // }

    // Add default social media links
    const defaultLinks = [
      {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/company/aloha-vista',
        enabled: true,
        order: 0,
      },
      {
        platform: 'twitter',
        url: 'https://twitter.com/alohavista',
        enabled: true,
        order: 1,
      },
      {
        platform: 'facebook',
        url: 'https://facebook.com/alohavista',
        enabled: false,
        order: 2,
      },
      {
        platform: 'instagram',
        url: 'https://instagram.com/alohavista',
        enabled: false,
        order: 3,
      },
    ]

    for (const linkData of defaultLinks) {
      const result = await createSocialMediaLink(linkData)
      console.log(`Created ${linkData.platform} link:`, result.url)
    }

    console.log('✅ Social media links seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding social media links:', error)
  }

  process.exit(0)
}

seedSocialMediaLinks()
