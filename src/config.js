// Central config — ganti nomor WA & data di sini.
export const WHATSAPP_NUMBER = '6285797932797' // ganti nomor kamu (format internasional, tanpa +)
export const WHATSAPP_MESSAGE = 'Halo KETUPAT! Mau pesan jasa ngerjain tugas dong.'

export const waLink = () =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const INSTAGRAM_HANDLE = 'ketupat.it'
export const igLink = () => `https://instagram.com/${INSTAGRAM_HANDLE}`
