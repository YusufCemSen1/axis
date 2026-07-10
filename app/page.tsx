import { prisma } from "@/lib/db";
import { rawDb } from "@/lib/raw-db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import NewsSlider from "@/components/NewsSlider";
import TestimonialsSection from "@/components/TestimonialsSection";
import TrainersPreview from "@/components/TrainersPreview";
import BlogPreview from "@/components/BlogPreview";
import VlogPreview from "@/components/VlogPreview";
import MembershipsSection from "@/components/MembershipsSection";
import InstagramSection from "@/components/InstagramSection";
import ContactSection from "@/components/ContactSection";

export const revalidate = 60;

export default async function Home() {
  const [settings, trainers, posts, vlogs, igPosts, plans] = await Promise.all([
    prisma.siteSetting.findMany().then((s) => {
      const m: Record<string, string> = {};
      for (const i of s) m[i.key] = i.value;
      return m;
    }),
    prisma.trainer.findMany({ where: { active: true }, orderBy: { order: "asc" }, take: 4 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { date: "desc" }, take: 3 }),
    prisma.vlog.findMany({ where: { published: true }, orderBy: { order: "asc" }, take: 3 }),
    prisma.instagramPost.findMany({ where: { active: true }, orderBy: { order: "asc" }, take: 9 }),
    prisma.membershipPlan.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
  ]);

  const news = (rawDb.prepare(`SELECT * FROM "News" WHERE "published" = 1 ORDER BY "order" ASC`).all() as Record<string, unknown>[]).map((r) => ({
    id: r.id as string,
    slug: r.slug as string,
    title: r.title as string,
    excerpt: r.excerpt as string,
    image: r.image as string | null,
  }));

  const testimonials = (rawDb.prepare(`SELECT * FROM "Testimonial" WHERE "active" = 1 ORDER BY "order" ASC`).all() as Record<string, unknown>[]).map((r) => ({
    id: r.id as string,
    name: r.name as string,
    role: r.role as string | null,
    content: r.content as string,
    rating: Number(r.rating),
    photo: r.photo as string | null,
  }));

  return (
    <main>
      <Navbar />
      <HeroSection settings={settings} />
      <ServicesSection />
      <AboutSection settings={settings} />
      <NewsSlider news={news} />
      <TrainersPreview trainers={trainers} />
      <MembershipsSection plans={plans} />
      <TestimonialsSection testimonials={testimonials} />
      <BlogPreview posts={posts} />
      <VlogPreview vlogs={vlogs} />
      <InstagramSection posts={igPosts} handle={settings.instagram_handle || "axistrainingstudioacibadem"} />
      <ContactSection settings={settings} />
      <Footer />
    </main>
  );
}
