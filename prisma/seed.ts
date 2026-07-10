import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import Database from "libsql";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";

const adapter = new PrismaLibSql({ url: `file:${process.cwd()}/dev.db` });
const prisma = new PrismaClient({ adapter });
const rawDb = new Database(`${process.cwd()}/dev.db`);

async function main() {
  // Admin kullanıcı
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@axisstudio.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@axisstudio.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Üyelik planları
  const plans = [
    { name: "Başlangıç", price: 1500, duration: 30, features: JSON.stringify(["Serbest alan kullanımı", "Haftalık 2 grup ders", "Vücut analizi"]), order: 1 },
    { name: "Standart", price: 2500, duration: 30, features: JSON.stringify(["Serbest alan kullanımı", "Sınırsız grup ders", "Vücut analizi", "Aylık 2 PT seansı"]), popular: true, color: "#3CC8C8", order: 2 },
    { name: "Premium", price: 4000, duration: 30, features: JSON.stringify(["Serbest alan kullanımı", "Sınırsız grup ders", "Vücut analizi", "Haftalık 3 PT seansı", "Beslenme koçluğu", "Öncelikli rezervasyon"]), order: 3 },
  ];
  for (const plan of plans) {
    await prisma.membershipPlan.upsert({
      where: { id: plan.name },
      update: {},
      create: { id: plan.name, ...plan },
    });
  }

  // Antrenörler
  const trainers = [
    {
      slug: "ali-demir",
      name: "Ali Demir",
      title: "Baş Antrenör & Kurucu",
      shortBio: "10 yıllık deneyimiyle fonksiyonel antrenman ve güç sporları uzmanı.",
      fullBio: JSON.stringify(["Ali Demir, spor bilimleri alanında lisans ve yüksek lisans eğitimini tamamladıktan sonra kariyerine uluslararası fitness merkezlerinde başlamıştır.", "10 yılı aşkın aktif antrenörlük deneyimiyle 500'den fazla bireye özel program hazırlamıştır.", "Axis Training Studio'yu kurma misyonu, Acıbadem'de bilimsel temelli antrenman sunmaktır."]),
      specialties: JSON.stringify(["Güç & Kondisyon", "Fonksiyonel Antrenman", "Vücut Kompozisyonu", "Sporcu Performansı"]),
      certifications: JSON.stringify(["NSCA-CSCS", "CrossFit Level 2", "FMS Sertifikası"]),
      experience: "10+ yıl",
      instagram: "axistrainingstudioacibadem",
      quote: "Her antrenman, dünden daha güçlü bir versiyonuna ulaşma fırsatıdır.",
      order: 1,
    },
    {
      slug: "selin-kaya",
      name: "Selin Kaya",
      title: "Pilates & Yoga Uzmanı",
      shortBio: "Bütünsel sağlık yaklaşımıyla pilates, yoga ve nefes teknikleri uzmanı.",
      fullBio: JSON.stringify(["Selin Kaya, Hacettepe Üniversitesi mezunu olup ardından Londra'da pilates eğitimi almıştır.", "Postür bozuklukları ve gebelik sonrası iyileşme konularında uzmanlaşmıştır.", "7 yıllık öğretim deneyimiyle yüzlerce kişiye pilates ve yoga eğitimi vermiştir."]),
      specialties: JSON.stringify(["Pilates", "Hatha Yoga", "Nefes Teknikleri", "Postür Düzeltme"]),
      certifications: JSON.stringify(["STOTT Pilates", "RYT-200 Yoga", "Pre/Post Natal Fitness"]),
      experience: "7 yıl",
      quote: "Vücudunuzu dinlemek, en güçlü antrenman aracınızdır.",
      order: 2,
    },
    {
      slug: "mehmet-arslan",
      name: "Mehmet Arslan",
      title: "Kişisel Antrenör & Beslenme Koçu",
      shortBio: "Kilo yönetimi ve metabolik sağlık konularında bütüncül yaklaşım sunan uzman.",
      fullBio: JSON.stringify(["Mehmet Arslan, egzersiz fizyolojisi alanındaki birikimini pratik antrenman metodolojisiyle birleştirmektedir.", "Metabolik sağlık ve yaşam tarzı değişikliği konularında kapsamlı programlar geliştirmektedir.", "Davranışsal beslenme danışmanlığı eğitimini de tamamlamıştır."]),
      specialties: JSON.stringify(["Kilo Yönetimi", "Metabolik Sağlık", "Spor Beslenmesi", "HIIT"]),
      certifications: JSON.stringify(["ACSM-CPT", "Precision Nutrition Level 2", "TRX Sertifikası"]),
      experience: "6 yıl",
      quote: "Doğru beslenme ve akıllı antrenman, kalıcı dönüşümün iki anahtarıdır.",
      order: 3,
    },
    {
      slug: "ayse-yilmaz",
      name: "Ayşe Yılmaz",
      title: "Kadın Sağlığı & Rehabilitasyon Uzmanı",
      shortBio: "Kadın sağlığı, rehabilitasyon ve fonksiyonel hareket üzerine uzmanlaşmış antrenör.",
      fullBio: JSON.stringify(["Ayşe Yılmaz, fizyoterapi lisansının ardından spor rehabilitasyonu ve kadın sağlığı alanında ihtisas yapmıştır.", "Yaralanma sonrası spora dönüş süreçleri ve hamilelik dönemi egzersizleri konularında programlar geliştirmektedir.", "Axis Training Studio'da kadın üyelerimizin bütünsel sağlık yolculuklarına destek olmaktadır."]),
      specialties: JSON.stringify(["Kadın Sağlığı", "Rehabilitasyon", "Prenatal/Postnatal Fitness", "Fonksiyonel Hareket"]),
      certifications: JSON.stringify(["Fizyoterapi Lisansı", "Pelvic Floor Rehab", "Pre/Postnatal Exercise"]),
      experience: "8 yıl",
      quote: "Kadın vücudu mucizedir; ona gereken saygıyı gösterirken güçlendiriyoruz.",
      order: 4,
    },
  ];
  for (const trainer of trainers) {
    await prisma.trainer.upsert({ where: { slug: trainer.slug }, update: {}, create: trainer });
  }

  // Blog yazıları
  const posts = [
    {
      slug: "fonksiyonel-antrenman-nedir",
      title: "Fonksiyonel Antrenman Nedir ve Neden Bu Kadar Etkili?",
      excerpt: "Günlük yaşam hareketlerini taklit eden egzersizlere dayanan fonksiyonel antrenman neden daha fazla fayda sağlar?",
      content: JSON.stringify(["Fonksiyonel antrenman, vücudunuzun gerçek hayatta kullandığı hareketleri taklit eden egzersizlerden oluşur.", "Geleneksel ağırlık antrenmanı genellikle tek bir kas grubunu izole ederken, fonksiyonel antrenman birden fazla kas grubunu eş zamanlı aktive eder.", "Araştırmalar, fonksiyonel antrenmanın düşme riskini %40'a kadar azaltabileceğini göstermektedir.", "Axis Training Studio'da tüm programlarımız fonksiyonel hareket prensipleri üzerine inşa edilmiştir."]),
      authorName: "Ali Demir",
      date: "2026-06-10",
      category: "Antrenman",
      readTime: "5 dk",
      tags: JSON.stringify(["Fonksiyonel Antrenman", "Fitness"]),
    },
    {
      slug: "protein-ne-kadar-tuketmeli",
      title: "Günlük Ne Kadar Protein Tüketmelisiniz?",
      excerpt: "Protein ihtiyacı kişiden kişiye farklılık gösterir. Hedefinize göre doğru miktarı nasıl hesaplayacağınızı öğrenin.",
      content: JSON.stringify(["Protein, kasların onarımı için vazgeçilmez bir besin maddesidir.", "Genel popülasyon için önerilen günlük protein miktarı kg başına 0,8 gramdır.", "Aktif bireyler için bu rakam 1,6-2,2 g/kg aralığına çıkmaktadır.", "Protein kaynaklarınızı çeşitlendirmek önemlidir: tavuk, yumurta, balık ve baklagiller kaliteli protein kaynaklarıdır."]),
      authorName: "Mehmet Arslan",
      date: "2026-06-05",
      category: "Beslenme",
      readTime: "4 dk",
      tags: JSON.stringify(["Beslenme", "Protein"]),
    },
    {
      slug: "pilates-vs-yoga-farklar",
      title: "Pilates mi Yoga mı? İkisi Arasındaki Temel Farklar",
      excerpt: "Pilates ve yoga her ikisi de güçlü zihin-beden pratikleridir; ancak odakları ve teknikleri açısından farklılıklar taşır.",
      content: JSON.stringify(["Pilates, 20. yüzyılın başında Joseph Pilates tarafından geliştirilen bir hareket sistemidir.", "Yoga ise binlerce yıllık geçmişe sahip, ruhsal ve fiziksel bir pratiktir.", "Postür sorunları için pilates daha spesifik sonuçlar verirken, stres yönetimi için yoga önerilmektedir.", "En ideal yaklaşım, her ikisini tamamlayıcı olarak kullanmaktır."]),
      authorName: "Selin Kaya",
      date: "2026-05-28",
      category: "Wellness",
      readTime: "6 dk",
      tags: JSON.stringify(["Pilates", "Yoga", "Wellness"]),
    },
    {
      slug: "kadin-agirlik-calismalari-efsaneler",
      title: "Kadınlar Ağırlık Çalışmalı mı? 5 Yaygın Efsane",
      excerpt: "'Ağırlık kaldırırsam fazla kas yaparım' gibi mitlerin bilimsel gerçeği nedir?",
      content: JSON.stringify(["Kadınlar arasında ağırlık antrenmanına dair pek çok yanlış inanış bulunmaktadır.", "Efsane 1: 'Ağırlık kaldırırsam fazla kas yaparım.' Gerçek: Kadınlarda testosteron seviyeleri çok daha düşüktür.", "Efsane 2: 'Yağ yakmak için sadece kardiyo yeterlidir.' Gerçek: Ağırlık antrenmanı bazal metabolik hızı artırır.", "Axis Training Studio'da kadın üyelerimiz için özel güç antrenmanı programları sunulmaktadır."]),
      authorName: "Ayşe Yılmaz",
      date: "2026-05-20",
      category: "Antrenman",
      readTime: "5 dk",
      tags: JSON.stringify(["Kadın Sağlığı", "Ağırlık Antrenmanı"]),
    },
  ];
  for (const post of posts) {
    await prisma.blogPost.upsert({ where: { slug: post.slug }, update: {}, create: post });
  }

  // Vloglar
  const vlogs = [
    { title: "30 Dakikada Tam Vücut Antrenmanı", description: "Ekipmansız, evinizde yapabileceğiniz etkili tam vücut antrenmanı.", youtubeId: "dQw4w9WgXcQ", date: "2026-06-12", duration: "31:45", category: "Antrenman", order: 1 },
    { title: "Sabah Rutini: 10 Dakika Mobilite", description: "Güne enerjik başlamak için mobilite ve esneme rutini.", youtubeId: "dQw4w9WgXcQ", date: "2026-06-05", duration: "10:20", category: "Wellness", order: 2 },
    { title: "Doğru Squat Tekniği – 5 Hata", description: "Squat yaparken en çok yapılan hataları Ali Demir anlatıyor.", youtubeId: "dQw4w9WgXcQ", date: "2026-05-22", duration: "14:38", category: "Teknik", order: 3 },
  ];
  for (const vlog of vlogs) {
    await prisma.vlog.create({ data: vlog }).catch(() => {});
  }

  // Site ayarları
  const settings = [
    { key: "hero_title", value: "AXIS" },
    { key: "hero_subtitle", value: "training studio" },
    { key: "hero_description", value: "Acıbadem'de premium antrenman deneyimi. Hedeflerine ulaşmak için buradayız." },
    { key: "about_text", value: "Axis Training Studio, Acıbadem'in kalbinde konumlanan premium bir fitness ve kişisel antrenman stüdyosudur." },
    { key: "contact_address", value: "Acıbadem Caddesi No:216 A Blok Pembe Köşk Apartman, Acıbadem, İstanbul 34660" },
    { key: "contact_phone", value: "+90 (216) 000 00 00" },
    { key: "contact_email", value: "info@axistrainingstudio.com" },
    { key: "contact_hours_weekday", value: "Pazartesi – Cumartesi: 07:00 – 21:00" },
    { key: "contact_hours_weekend", value: "Pazar: 09:00 – 18:00" },
    { key: "instagram_handle", value: "axistrainingstudioacibadem" },
    { key: "youtube_channel", value: "UCxxxxxxxx" },
    { key: "stat_members", value: "500+" },
    { key: "stat_trainers", value: "10+" },
    { key: "stat_years", value: "5" },
  ];
  for (const s of settings) {
    await prisma.siteSetting.upsert({ where: { key: s.key }, update: { value: s.value }, create: s });
  }

  // Haberler (News.slug üzerinden upsert)
  const news = [
    {
      slug: "yeni-kickbox-programi-basliyor",
      title: "Yeni Kickboks Programımız Başlıyor",
      excerpt: "Axis Training Studio'da her seviyeye uygun yeni kickboks seansları takvimimize eklendi.",
      content: "Axis Training Studio olarak üyelerimizin talepleri doğrultusunda kickboks programımızı genişlettik. Başlangıç ve orta seviye gruplar için haftanın farklı günlerinde seanslar açıldı. Detaylı program için stüdyomuzu ziyaret edebilir veya Instagram hesabımızdan güncel saatleri takip edebilirsiniz.",
      image: null,
      published: 1,
      order: 1,
    },
    {
      slug: "wellness-workshop-etkinligi",
      title: "Wellness Workshop Etkinliğimize Katılım Ücretsiz",
      excerpt: "Beslenme, zihin ve beden sağlığı üzerine düzenlediğimiz atölyeye tüm üyelerimiz davetlidir.",
      content: "Sürdürülebilir yaşam alışkanlıkları ve bütünsel sağlık üzerine düzenlediğimiz Wellness Workshop etkinliğimizde uzman konuklarımızla bir araya geliyoruz. Katılım tüm üyelerimiz ve misafirlerine ücretsizdir, yer sınırlı olduğundan önceden kayıt önerilir.",
      image: null,
      published: 1,
      order: 2,
    },
    {
      slug: "pilates-on-the-boat-etkinligi",
      title: "Pilates On The Boat: İstanbul Boğazı'nda Özel Seans",
      excerpt: "Boğaz manzarasında mat pilates deneyimi için özel etkinliğimiz yaklaşıyor.",
      content: "Axis Training Studio olarak alışılmışın dışında bir deneyim sunmak için İstanbul Boğazı'nda özel bir tekne üzerinde mat pilates seansı düzenliyoruz. Sınırlı kontenjanlı bu etkinlik için stüdyomuzdan veya Instagram hesabımızdan bilgi alabilirsiniz.",
      image: null,
      published: 1,
      order: 3,
    },
  ];
  for (const n of news) {
    const existing = rawDb.prepare(`SELECT id FROM "News" WHERE slug = ?`).get(n.slug);
    if (!existing) {
      rawDb
        .prepare(
          `INSERT INTO "News" ("id","slug","title","excerpt","content","image","published","order") VALUES (?,?,?,?,?,?,?,?)`
        )
        .run(randomUUID(), n.slug, n.title, n.excerpt, n.content, n.image, n.published, n.order);
    }
  }

  // Müşteri yorumları (doğal bir tekil anahtarı olmadığından tablo boşsa ekleniyor)
  const testimonialsCount = rawDb.prepare(`SELECT COUNT(*) as count FROM "Testimonial"`).get() as { count: number };
  if (testimonialsCount.count === 0) {
    const testimonials = [
      { name: "Elif K.", role: "Üye - 2 yıldır", content: "Antrenörlerin ilgisi ve programın kişiye özel oluşu fark yaratıyor. 2 yıldır düzenli geliyorum, hem fiziksel hem motivasyon anlamında büyük katkısı oldu.", rating: 5, photo: null, active: 1, order: 1 },
      { name: "Mert Y.", role: "Üye - 8 aydır", content: "Kickboks seanslarına başladığımdan beri hem kondisyonum arttı hem de stresimi çok daha iyi atıyorum. Stüdyo ortamı çok temiz ve profesyonel.", rating: 5, photo: null, active: 1, order: 2 },
      { name: "Zeynep A.", role: "Üye - 1 yıldır", content: "Pilates derslerini çok seviyorum, Selin Hoca'nın anlatımı harika. Postür sorunlarım büyük ölçüde düzeldi.", rating: 5, photo: null, active: 1, order: 3 },
      { name: "Can T.", role: "Üye - 6 aydır", content: "Beslenme koçluğu desteğiyle birlikte hedeflerime çok daha hızlı ulaştım. Axis ailesinin bir parçası olmaktan mutluyum.", rating: 5, photo: null, active: 1, order: 4 },
    ];
    for (const t of testimonials) {
      rawDb
        .prepare(
          `INSERT INTO "Testimonial" ("id","name","role","content","rating","photo","active","order") VALUES (?,?,?,?,?,?,?,?)`
        )
        .run(randomUUID(), t.name, t.role, t.content, t.rating, t.photo, t.active, t.order);
    }
  }

  console.log("✅ Seed tamamlandı");
}

main().finally(() => prisma.$disconnect());
