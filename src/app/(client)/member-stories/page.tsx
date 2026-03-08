import { Metadata } from 'next'
import { MemberStories } from '@/components/pages/MemberStories'

export const metadata: Metadata = {
  title: 'Member Stories | Aloha Vista',
  description: 'Discover inspiring success stories from our members at Aloha Vista. Learn how our professional networking platform has transformed businesses and careers.',
}

export default function MemberStoriesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-primary-600 to-brand-primary-800 text-white py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Member Stories
          </h1>
          <p className="text-xl text-brand-primary-100 max-w-3xl mx-auto mb-8">
            Discover how our members are leveraging Aloha Vista to build meaningful connections, 
            grow their businesses, and achieve their professional goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">500+</span>
              </div>
              <span className="text-brand-primary-100">Success Stories</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">50+</span>
              </div>
              <span className="text-brand-primary-100">Countries</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold">95%</span>
              </div>
              <span className="text-brand-primary-100">Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Read inspiring stories from our members who have found success through our platform.
            </p>
          </div>
          
          <MemberStories featured={false} limit={12} showViewAll={false} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-primary-600 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Share Your Story
          </h2>
          <p className="text-xl text-brand-primary-100 mb-8">
            Have a success story to share? We'd love to hear how Aloha Vista has helped you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-brand-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Share Your Story
            </a>
            <a
              href="/membership"
              className="inline-flex items-center px-8 py-4 bg-brand-primary-700 text-white font-semibold rounded-xl hover:bg-brand-primary-800 transition-colors"
            >
              Become a Member
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
