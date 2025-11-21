import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const PRODUCTS = [
  {
    id: "kars-gravyeri",
    title: "Kars Gravyeri (1kg)",
    subtitle: "Satıcı: Ali Amca'nın Çiftliği",
    price: 350,
    image: "/images/kars-gravyeri-kart.jpg",
    category: "yoresel",
  },
  {
    id: "cilek-receli",
    title: "Organik Çilek Reçeli",
    subtitle: "Satıcı: Ayşe'nin Mutfağı",
    price: 90,
    image: "/images/cilek-receli-kart.jpg",
    category: "yoresel",
  },
  {
    id: "zeytinyagi",
    title: "Taş Baskı Zeytinyağı",
    subtitle: "Satıcı: Ege Köy Kooperatifi",
    price: 220,
    image: "/images/zeytinyagi-kart.jpg",
    category: "yoresel",
  },
  {
    id: "tulum",
    title: "Erzincan Tulum Peyniri",
    subtitle: "Satıcı: Yayla Bakkaliyesi",
    price: 280,
    image: "/images/tulum-peyniri-kart.jpg",
    category: "yoresel",
  },
  {
    id: "seramik-fincan",
    title: "El Yapımı Seramik Fincan",
    subtitle: "Tasarımcı: Zeynep'in Atölyesi",
    price: 180,
    image: "/images/seramik.jpg",
    category: "atolye",
  },
  {
    id: "deri-kilif",
    title: "El İşçiliği Deri Kılıf",
    subtitle: "Tasarımcı: Mert's Design",
    price: 250,
    image: "/images/deri-kilif-kart.jpg",
    category: "atolye",
  },
  {
    id: "makrome",
    title: "Makrome Duvar Süsü",
    subtitle: "Tasarımcı: Hayal Atölyesi",
    price: 150,
    image: "/images/makrome-sus-kart.jpg",
    category: "atolye",
  },
];

async function main() {
  for (const p of PRODUCTS) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {
        title: p.title,
        subtitle: p.subtitle ?? null,
        price: p.price,
        image: p.image,
        category: p.category,
      },
      create: {
        id: p.id,
        title: p.title,
        subtitle: p.subtitle ?? null,
        price: p.price,
        image: p.image,
        category: p.category,
      },
    });
  }
  console.log("Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
