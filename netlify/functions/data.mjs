/* GET /api/data     data terbaru (tanpa riwayat). ?rev=N mengembalikan 204 bila tidak ada yang baru.
   GET /api/riwayat  catatan perubahan, terbaru lebih dulu. */
import { baca, jawab, tanpaRiwayat } from '../lib/toko.mjs';

export default async req => {
  try {
    const u = new URL(req.url), { data } = await baca();
    if (u.pathname.endsWith('/riwayat')) return jawab({ rev: data.rev, riwayat: [...data.riwayat].reverse() });
    const rev = u.searchParams.get('rev');
    return rev !== null && Number(rev) === data.rev ? jawab(null, 204) : jawab(tanpaRiwayat(data));
  } catch (e) {
    console.error(e);
    return jawab({ galat: 'Penyimpanan sedang bermasalah. Coba lagi sebentar.' }, 500);
  }
};
export const config = { path: ['/api/data', '/api/riwayat'], method: 'GET' };
