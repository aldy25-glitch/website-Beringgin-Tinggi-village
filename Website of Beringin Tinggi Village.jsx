import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, ArrowRight, Users, Building2, Newspaper, Images, Landmark, Shield } from "lucide-react";

// ==========================
// DATA DUMMY — silakan ubah sesuai desa Anda
// ==========================
const DESA = {
  nama: "Desa Suka Maju",
  kabupaten: "Kabupaten Sejahtera",
  provinsi: "Provinsi Nusantara",
  kodePos: "12345",
  alamat: "Jl. Merdeka No. 1, Desa Suka Maju",
  telepon: "+62 812-3456-7890",
  email: "pemdes@sukamaju.id",
  heroTagline: "Desa Tangguh, Maju, dan Sejahtera",
  heroSub: "Transparansi pelayanan publik, partisipasi warga, dan pembangunan berkelanjutan.",
  visi: "Mewujudkan Desa Suka Maju yang maju, mandiri, dan berdaya saing berbasis gotong royong dan kearifan lokal.",
  misi: [
    "Meningkatkan kualitas pelayanan administrasi desa yang cepat dan transparan.",
    "Mendorong ekonomi kreatif, UMKM, dan pertanian berkelanjutan.",
    "Membangun infrastruktur desa yang inklusif dan ramah lingkungan.",
    "Menguatkan pendidikan, kesehatan, dan ketahanan sosial masyarakat.",
  ],
};

const LAYANAN = [
  { title: "Surat Keterangan Domisili", desc: "Pengajuan online, proses 1–2 hari kerja.", icon: Landmark },
  { title: "Pengantar KTP/KK", desc: "Verifikasi data kependudukan oleh operator desa.", icon: Shield },
  { title: "Surat Keterangan Usaha (SKU)", desc: "Untuk keperluan perbankan dan legalitas UMKM.", icon: Building2 },
  { title: "Pengantar Nikah", desc: "Koordinasi dengan KUA setempat.", icon: Users },
];

const BERITA = [
  {
    title: "Musrenbang Desa 2025 Berjalan Partisipatif",
    date: "12 Agustus 2025",
    excerpt: "Warga aktif mengajukan usulan prioritas infrastruktur dan pemberdayaan.",
  },
  {
    title: "Pelatihan Digital untuk UMKM",
    date: "28 Juli 2025",
    excerpt: "Sebanyak 45 pelaku usaha mengikuti pelatihan pemasaran daring.",
  },
  {
    title: "Posyandu Balita Bulan Ini",
    date: "5 Juli 2025",
    excerpt: "Jadwal penimbangan dan imunisasi rutin di Balai Desa.",
  },
];

// Struktur organisasi: pohon hierarki sederhana
const STRUKTUR = {
  jabatan: "Kepala Desa",
  nama: "Budi Santosa",
  anak: [
    {
      jabatan: "Sekretaris Desa",
      nama: "Siti Rahma",
      anak: [
        { jabatan: "Kaur Umum", nama: "Hendra" },
        { jabatan: "Kaur Keuangan", nama: "Lestari" },
        { jabatan: "Kaur Perencanaan", nama: "Agus" },
      ],
    },
    {
      jabatan: "Kepala Urusan Pemerintahan",
      nama: "Dewi Kartika",
      anak: [
        { jabatan: "Kasi Pelayanan", nama: "Rizky" },
        { jabatan: "Kasi Kesejahteraan", nama: "Mawar" },
      ],
    },
    {
      jabatan: "Kepala Dusun",
      nama: "(Kadus A, Kadus B, Kadus C)",
    },
    {
      jabatan: "BPD (Badan Permusyawaratan Desa)",
      nama: "Ketua: Andi Pratama",
    },
  ],
};

// ==========================
// KOMPONEN BANTUAN
// ==========================
function Section({ id, title, subtitle, children }: any) {
  return (
    <section id={id} className="py-16 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
          {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function OrgNode({ node }: any) {
  return (
    <div className="flex flex-col items-center">
      <Card className="min-w-[220px] text-center">
        <CardHeader className="pb-2">
          <CardTitle className="text-base leading-tight">{node.jabatan}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="font-semibold">{node.nama}</p>
        </CardContent>
      </Card>
      {node.anak && node.anak.length > 0 && (
        <div className="relative">
          {/* garis vertikal */}
          <div className="h-6 w-px bg-border mx-auto" />
          {/* anak-anak */}
          <div className="flex flex-wrap justify-center gap-8">
            {node.anak.map((child: any, idx: number) => (
              <div key={idx} className="flex flex-col items-center">
                {/* garis horizontal */}
                <div className="h-px w-16 bg-border mb-6" />
                <OrgNode node={child} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Nav() {
  const items = [
    { href: "#beranda", label: "Beranda" },
    { href: "#profil", label: "Profil Desa" },
    { href: "#visimisi", label: "Visi & Misi" },
    { href: "#struktur", label: "Struktur" },
    { href: "#layanan", label: "Layanan" },
    { href: "#berita", label: "Berita" },
    { href: "#galeri", label: "Galeri" },
    { href: "#kontak", label: "Kontak" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/70 border-b">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-xl bg-primary/10 grid place-content-center">
            <Building2 className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="font-bold">{DESA.nama}</div>
            <div className="text-xs text-muted-foreground">{DESA.kabupaten}, {DESA.provinsi}</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {items.map((it) => (
            <a key={it.href} href={it.href} className="hover:text-primary transition-colors">
              {it.label}
            </a>
          ))}
        </nav>
        <a href="#kontak" className="hidden md:inline-flex">
          <Button size="sm">Hubungi Kami</Button>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="beranda" className="pt-10 md:pt-16">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            {DESA.heroTagline}
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg">{DESA.heroSub}</p>
          <div className="mt-6 flex gap-3">
            <a href="#layanan"><Button>Layanan Publik <ArrowRight className="ml-2 h-4 w-4" /></Button></a>
            <a href="#profil"><Button variant="outline">Profil Desa</Button></a>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="secondary">Transparan</Badge>
            <Badge variant="secondary">Partisipatif</Badge>
            <Badge variant="secondary">Berkelanjutan</Badge>
          </div>
        </div>
        <div className="aspect-video rounded-2xl border bg-muted grid place-content-center text-muted-foreground">
          <span className="text-sm">(Area Banner/Galeri Video Desa)</span>
        </div>
      </div>
    </section>
  );
}

export default function WebsiteDesa() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />

      <Section id="profil" title="Profil Desa" subtitle="Informasi umum mengenai wilayah dan potensi desa.">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Letak Administratif</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {DESA.alamat}</div>
              <div className="text-muted-foreground">{DESA.kabupaten}, {DESA.provinsi} {DESA.kodePos}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Demografi (ringkas)</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <div>Jumlah Penduduk: <strong>7.520 jiwa</strong></div>
              <div>KK: <strong>2.135</strong> | Dusun: <strong>3</strong></div>
              <div>Mata Pencaharian: Pertanian, UMKM, Jasa</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Potensi Unggulan</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <div>– Beras organik</div>
              <div>– Kerajinan bambu</div>
              <div>– Ekowisata sungai</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id="visimisi" title="Visi & Misi">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Visi</CardTitle></CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{DESA.visi}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Misi</CardTitle></CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                {DESA.misi.map((m, i) => (<li key={i}>{m}</li>))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id="struktur" title="Struktur Organisasi" subtitle="Pemerintahan Desa dan Lembaga Desa">
        <div className="overflow-x-auto py-6">
          <OrgNode node={STRUKTUR} />
        </div>
        <p className="text-sm text-muted-foreground mt-4">*Struktur dapat disesuaikan: tambah/hapus jabatan pada objek <code>STRUKTUR</code>.</p>
      </Section>

      <Section id="layanan" title="Layanan Publik" subtitle="Ajukan administrasi kependudukan dan layanan desa.">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LAYANAN.map((l, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <span className="h-9 w-9 rounded-xl bg-primary/10 grid place-content-center">
                    <l.icon className="h-5 w-5" />
                  </span>
                  <CardTitle className="text-base">{l.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{l.desc}</CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 p-4 border rounded-2xl">
          <p className="font-medium mb-3">Form Pengajuan Cepat</p>
          <form className="grid md:grid-cols-3 gap-3">
            <Input placeholder="Nama Lengkap" required />
            <Input placeholder="NIK" required />
            <Input placeholder="Nomor WA" />
            <Input placeholder="Jenis Layanan (mis. SKU)" className="md:col-span-2" />
            <Button type="submit">Kirim Pengajuan</Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">*Form demo (belum terhubung ke backend).</p>
        </div>
      </Section>

      <Section id="berita" title="Berita Desa" subtitle="Kabar terbaru kegiatan dan pengumuman.">
        <div className="grid md:grid-cols-3 gap-6">
          {BERITA.map((b, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <Badge variant="secondary">{b.date}</Badge>
                <CardTitle className="mt-2 text-lg">{b.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">{b.excerpt}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="galeri" title="Galeri Desa">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] rounded-xl border bg-muted grid place-content-center">
              <Images className="h-6 w-6" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="kontak" title="Kontak & Lokasi">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Kontak Pemerintah Desa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {DESA.telepon}</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> {DESA.email}</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {DESA.alamat}</div>
              <p className="text-muted-foreground">{DESA.kabupaten}, {DESA.provinsi} {DESA.kodePos}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Peta (Placeholder)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video rounded-xl border bg-muted grid place-content-center text-muted-foreground">
                <span className="text-sm">Sematkan peta Google Maps di sini</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 p-4 border rounded-2xl">
          <p className="font-medium mb-3">Kirim Pesan</p>
          <form className="grid gap-3">
            <div className="grid md:grid-cols-2 gap-3">
              <Input placeholder="Nama" />
              <Input placeholder="Email" />
            </div>
            <Textarea placeholder="Pesan Anda" rows={5} />
            <Button type="submit">Kirim</Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">*Form demo.</p>
        </div>
      </Section>

      <footer className="border-t mt-16">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-semibold">{DESA.nama}</div>
            <div className="text-muted-foreground">© {new Date().getFullYear()} Pemerintah Desa. All rights reserved.</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#berita" className="hover:text-primary">Berita</a>
            <a href="#layanan" className="hover:text-primary">Layanan</a>
            <a href="#struktur" className="hover:text-primary">Struktur</a>
            <a href="#kontak" className="hover:text-primary">Kontak</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
