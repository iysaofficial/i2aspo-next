/*
 * Pendaftaran ← dasbor IYSA. Satu-satunya sakelar adalah pendaftaran edisi ini
 * di dasbor; tidak ada tombol yang perlu diubah di kode situs:
 *   dibuka                → "buka"   (tombol daftar aktif)
 *   belum dibuka          → "segera" (Coming Soon 2027)
 *   sudah lewat batasnya  → "tutup"
 * Dasbor tak terjangkau dianggap "segera".
 */
import { useEffect, useState } from "react";

const API = "https://api-dashboard.iysa.or.id";
const SERI = "I2ASPO";
const EDISI = "i2aspo-2027";

let simpanan = null;
function ambilStatus() {
  if (!simpanan) {
    simpanan = fetch(`${API}/api/public/v1/_pendaftaran-invensi/${EDISI}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const d = j && j.data;
        if (d && d.dibuka === true) return "buka";
        if (d && d.tutup && new Date(d.tutup).getTime() < Date.now()) return "tutup";
        return "segera";
      })
      .catch(() => "segera");
  }
  return simpanan;
}

/** `null` selama belum terjawab — tombol disembunyikan supaya tulisannya tidak berganti di depan mata. */
export function useStatusDaftar() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    let hidup = true;
    ambilStatus().then((s) => { if (hidup) setStatus(s); });
    return () => { hidup = false; };
  }, []);
  return status;
}

/** Formulir pendaftaran dasbor (sisipan bersama, tampilannya diatur di dasbor). */
export function FormulirDaftar({ bahasa }) {
  useEffect(() => {
    const pasang = () => {
      const f = (window).IysaDaftar;
      if (f && f.pasang) f.pasang();
    };
    if (document.querySelector("script[data-iysa-daftar-loader]")) { pasang(); return; }
    const s = document.createElement("script");
    s.src = `${API}/embed/daftar.js`;
    s.async = true;
    s.setAttribute("data-iysa-daftar-loader", "");
    s.onload = pasang;
    document.body.appendChild(s);
  }, []);
  return <div data-iysa-daftar={SERI} data-iysa-edisi={EDISI} data-iysa-bahasa={bahasa} />;
}
