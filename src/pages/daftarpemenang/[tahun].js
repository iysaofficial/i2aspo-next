import Head from "next/head";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import { edisiPemenang } from "@/lib/pemenangDasbor";

const MODA = [
  { kunci: "online", label: "I2ASPO ONLINE" },
  { kunci: "offline", label: "I2ASPO OFFLINE" },
  { kunci: "", label: "I2ASPO" },
];

export default function PemenangTahun({ tahun, dokumen }) {
  return (
    <>
      <Head>
        <title>{`List of Winners ${tahun} | I2ASPO`}</title>
        <meta name="description" content={`List of Winners ${tahun} I2ASPO`} />
      </Head>
      <Navbar />
      <Breadcrumb items={[{ label: `List of Winners ${tahun}` }]} title="List of Winners" />
      <section className="winner-content">
        <h2 className="winner-subtitle">{`List of Winners ${tahun}`}</h2>
        <p>Choose the education level of the event you participated in</p>
        {MODA.map((m) => {
          const isi = dokumen.filter((d) => d.moda === m.kunci);
          return isi.length ? (
            <div key={m.kunci || "semua"} style={{ marginTop: 24 }}>
              <h3 style={{ marginBottom: 12, fontWeight: 600 }}>{m.label}</h3>
              <div className="winner-year-list">
                {isi.map((d) => (
                  <a key={d.id} href={d.url} className="winner-year-btn" target="_blank" rel="noopener noreferrer">
                    {d.judul}
                  </a>
                ))}
              </div>
            </div>
          ) : null;
        })}
      </section>
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const edisi = (await edisiPemenang()).find((e) => e.tahun === params.tahun);
  if (!edisi) return { notFound: true, revalidate: 300 };
  return { props: edisi, revalidate: 300 };
}
