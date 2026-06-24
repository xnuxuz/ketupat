// Central config — ganti nomor WA & data di sini.
export const WHATSAPP_NUMBER = '6281234567890' // ganti nomor kamu (format internasional, tanpa +)
export const WHATSAPP_MESSAGE = 'Halo KETUPAT! Mau pesan jasa ngerjain tugas dong.'

export const waLink = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
