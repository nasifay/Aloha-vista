'use client'

import { MemberStories } from '@/components/pages/MemberStories'
import type { SectionContent } from '@/lib/page-content-schema'

interface MemberStoriesSectionProps {
  content: SectionContent
}

export function MemberStoriesSection({ content }: MemberStoriesSectionProps) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          {content.badge && (
            <div className="inline-flex items-center px-4 py-2 bg-brand-primary-100 text-brand-primary-800 rounded-full text-sm font-medium mb-6">
              {content.badge}
            </div>
          )}
          
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            {content.title || "What Our Members Say"}
          </h2>
          
          {content.subtitle && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              {content.subtitle}
            </p>
          )}
          
          {content.description && (
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              {content.description}
            </p>
          )}
        </div>

        <MemberStories featured={true} limit={6} showViewAll={false} />

        {content.primaryCTA && (
          <div className="text-center mt-12">
            <a
              href={content.primaryCTA.url}
              className="inline-flex items-center px-8 py-4 bg-brand-primary-600 text-white font-semibold rounded-xl hover:bg-brand-primary-700 transition-colors"
            >
              {content.primaryCTA.text}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
