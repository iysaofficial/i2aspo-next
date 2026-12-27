import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FormulirDaftar } from "@/lib/pendaftaran";

export default function HomeRegist() {
  return (
    <>
      <Head>
        <title>Registration | I2ASPO</title>
      </Head>
      <Navbar />
      <main style={{ maxWidth: 960, margin: "0 auto", padding: "8rem 16px 4rem", minHeight: "80vh", textAlign: "left" }}>
        <FormulirDaftar bahasa="en" />
      </main>
      <Footer />
    </>
  );
}
