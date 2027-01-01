import type { Metadata } from "next"

import { requireSiteAcademy } from "@/lib/academy"
import { getAcademyBranding } from "@/lib/branding"
import { getAcademyHomepage } from "@/lib/courses"
import { getCurrentUser } from "@/lib/auth"

import AcademyHeader from "@/components/academy/academy-header"
import AcademyFooter from "@/components/academy/academy-footer"

import HeroSection from "@/components/academy/hero-section"
import AboutSection from "@/components/academy/about-section"
import CourseSection from "@/components/academy/course-section"
import FeaturedCourse from "@/components/academy/featured-course"
import CertificateSection from "@/components/academy/certificate-section"
import FAQSection from "@/components/academy/faq-section"
import CallToAction from "@/components/academy/call-to-action"

export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const academy = await requireSiteAcademy()

  const branding = await getAcademyBranding(academy.id)

  return {
    title: {
      absolute: academy.name,
    },

    description:
      branding.tagline ||
      `Discover courses and learning resources from ${academy.name}.`,

    openGraph: {
      title: academy.name,

      description:
        branding.tagline ||
        `Explore learning opportunities at ${academy.name}.`,

      type: "website",
      siteName: academy.name,
    },
  }
}

function brandAsset(id?: string | null) {
  return id
    ? `/brand/${encodeURIComponent(id)}`
    : null
}

function courseCover(
  id: string,
  hasCover: boolean
) {
  return hasCover
    ? `/cover/${encodeURIComponent(id)}`
    : null
}

export default async function AcademyHomePage() {
  const academy = await requireSiteAcademy()

  const [branding, homepage, user] = await Promise.all([
    getAcademyBranding(academy.id),

    getAcademyHomepage(academy.id),

    getCurrentUser(),
  ])

  const signedIn = Boolean(user)

  const images = {
    logo: brandAsset(branding.images.logo),

    cover: brandAsset(branding.images.cover),

    about: brandAsset(branding.images.about),

    icon: brandAsset(branding.images.icon),
  }

  // Only publicly visible course fields are passed to the UI.

  const courses = homepage.courses.map((course) => ({
    id: course.id,
    slug: course.slug,
    title: course.title,
    summary: course.summary ?? "",
    category: course.category ?? "",
    level: course.level,
    kind: course.kind,
    lessons: course.lessons,
    seconds: course.seconds,
    price: course.price ?? null,

    cover: courseCover(
      course.id,
      Boolean(course.cover)
    ),
  }))

  const featuredCourse = homepage.feature
    ? {
      id: homepage.feature.id,

      slug: homepage.feature.slug,

      title: homepage.feature.title,

      summary: homepage.feature.summary ?? "",

      category: homepage.feature.category ?? "",

      level: homepage.feature.level,

      kind: homepage.feature.kind,

      lessons: homepage.feature.lessons,

      seconds: homepage.feature.seconds,

      price: homepage.feature.price ?? null,

      cover: courseCover(
        homepage.feature.id,
        Boolean(homepage.feature.cover)
      ),

      parts: homepage.feature.parts.map((section) => ({
        title: section.title,

        lessons: section.lessons.map((lesson) => ({
          title: lesson.title,
          seconds: lesson.seconds ?? null,
        })),
      })),
    }
    : null

  const faqItems = branding.faq
    .slice(0, 8)
    .map((item) => ({
      question: item.question,
      answer: item.answer,
    }))

  return (
    <>
      {/* Academy navigation */}

      <AcademyHeader
        academyName={academy.name}
        logo={images.logo}
        signedIn={signedIn}
        signupsOpen={academy.signupsOpen}
      />

      <main id="main-content">
        {/* Hero */}

        <HeroSection
          academyName={academy.name}
          tagline={branding.tagline}
          title={branding.heroTitle}
          description={branding.heroBody}
          image={images.cover}
          signedIn={signedIn}
          signupsOpen={academy.signupsOpen}
        />

        {/* Featured course */}

        {featuredCourse && (
          <section
            id="featured"
            className="scroll-mt-24"
          >
            <FeaturedCourse
              course={featuredCourse}
            />
          </section>
        )}

        {/* Course catalogue */}

        <section
          id="courses"
          className="scroll-mt-24"
        >
          <CourseSection courses={courses} />
        </section>

        {/* About academy */}

        {(branding.aboutTitle ||
          branding.aboutBody ||
          images.about) && (
            <section
              id="about"
              className="scroll-mt-24"
            >
              <AboutSection
                academyName={academy.name}
                title={branding.aboutTitle}
                description={branding.aboutBody}
                image={images.about}
              />
            </section>
          )}

        {/* Certificates */}

        {homepage.certificate && (
          <section
            id="certificates"
            className="scroll-mt-24"
          >
            <CertificateSection
              academyName={academy.name}
            />
          </section>
        )}

        {/* Frequently asked questions */}

        {faqItems.length > 0 && (
          <section
            id="faq"
            className="scroll-mt-24"
          >
            <FAQSection items={faqItems} />
          </section>
        )}

        {/* Registration */}

        {(academy.signupsOpen || signedIn) && (
          <CallToAction
            academyName={academy.name}
            signedIn={signedIn}
            signupsOpen={academy.signupsOpen}
          />
        )}
      </main>

      <AcademyFooter
        academyName={academy.name}
        logo={images.logo}
        footerText={branding.footerText}
        supportEmail={branding.supportEmail}
        showPlatformCredit={branding.showPlatformCredit}
      />
    </>
  )
}