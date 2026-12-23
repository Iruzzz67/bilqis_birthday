/**
 * SATU-SATUNYA tempat teks personal.
 * Sumber: MASTER_PROMPT_BILQIS.md bagian 2 dan 4, ditambah keputusan pengguna 20 Des 2026
 * (nama pengirim "fairuzzz", teks "Music unavailable"; lagu diganti 22 Des 2026; kalimat pengantar ditambah dan pertanyaan utama dipindah ke Story dalam kartu surat 23 Des 2026).
 *
 * Aturan:
 * - Jangan menambah kenangan, cerita, durasi, atau janji.
 * - mainMessage dan closingMessage dikunci; ubah hanya dengan izin pengguna.
 */

export const mainMessage =
  'Kamu pasti tahu kalau aku suka kamu, tapi kamu mau nggak kalau jadi pacar aku?'

export const closingMessage = 'semogaa sehat selalu sayang.'

export const birthdayContent = {
  projectName: 'Bilqis Birthday Editorial',
  recipientName: 'Bilqis Aini Ibrahim',
  recipientFirstName: 'Bilqis',
  senderName: 'fairuzzz',
  birthdayDate: '23 December 2026',
  tone: 'Sweet, sincere, warm, personal',
  mainMessage,
  closingMessage,

  // PAGE 01 — COVER
  coverContent: {
    eyebrow: 'A LITTLE SOMETHING FOR YOU',
    heading: 'A Day Just for You.',
    headingLines: ['A Day', 'Just for', 'You.'],
    headingHighlight: 'You.',
    supportingText: 'Ada sesuatu yang ingin aku sampaikan di hari spesial kamu.',
    primaryButton: 'Open Your Birthday Letter',
    alternativeButton: 'Mulai Baca', // cadangan; belum dipakai
  },

  // PAGE 02 — BIRTHDAY GREETING
  greetingContent: {
    eyebrow: '01 / A SPECIAL DAY',
    heading: 'Happy Birthday, Bilqis.',
    headingLines: ['Happy', 'Birthday,', 'Bilqis.'],
    headingHighlight: 'Bilqis.',
    salutation: 'Selamat ulang tahun, Bilqis Aini Ibrahim.',
    paragraphs: [
      'Hari ini adalah hari spesial kamu. Semoga di usia yang baru ini, banyak hal baik datang menghampiri kamu.',
      'Semoga hari-hari kamu selalu dipenuhi kebahagiaan, kesehatan, dan hal-hal yang membuat kamu tersenyum.',
    ],
    closing: 'Enjoy your special day!',
    // Foto atas permintaan pengguna (22 Des 2026), dikembalikan ke slide 1 (Greeting) 23 Des 2026, dihosting di Vercel Blob. Kosongkan src untuk menyembunyikan foto.
    photo: {
      src: 'https://8wr3fey275ad3enm.public.blob.vercel-storage.com/bilqis-portrait.webp',
      width: 960,
      height: 1200,
      alt: 'Bilqis tersenyum sambil bersandar di pagar balkon, dengan pepohonan hijau di belakangnya.',
    },
  },

  // PAGE 04 — THE STORY (urutan ke-4 sejak 23 Des 2026; sebelumnya ke-3)
  storyContent: {
    eyebrow: '03 / SOMETHING I WANT TO SAY',
    heading: "There's Something on My Mind.",
    headingLines: ["There's Something", 'on My Mind.'],
    intro: [
      'Ada satu hal yang ingin aku tanyakan secara langsung.',
    ],
    // Pertanyaan utama kini ada di Story, di dalam kartu surat (permintaan pengguna 23 Des 2026). Teksnya tidak diubah.
    // Dipecah per baris HANYA untuk tata letak. Digabung dengan spasi, hasilnya harus sama dengan mainMessage.
    letter: {
      salutation: 'Untuk Bilqis,',
      messageLines: [
        'Kamu pasti tahu',
        'kalau aku suka kamu,',
        'tapi kamu mau nggak',
        'kalau jadi pacar aku?',
      ],
      messageHighlight: 'mau nggak', // frasa yang disorot kuning (keputusan pengguna: "boleh")
      signature: 'fairuzzz',
    },
    supportingText: 'Aku cuma ingin menyampaikan apa yang selama ini ingin aku katakan.',
  },

  // PAGE 03 — A LITTLE LETTER (urutan ke-3 sejak 23 Des 2026)
  letterContent: {
    eyebrow: '02 / A LETTER FOR YOU',
    heading: 'A Note, Just for You.',
    headingLines: ['A Note,', 'Just for You.'],
    salutation: 'Untuk Bilqis,',
    paragraphs: [
      'Di hari ulang tahun kamu ini, aku ingin memberikan sesuatu yang sedikit berbeda dari sekadar ucapan ulang tahun.',
      'Aku ingin kamu tahu bahwa ada perasaan yang ingin aku sampaikan.',
      'Karena ini hari spesial kamu, aku punya sesuatu yang menurutku spesial.',
      'Aku nggak tahu harus memulai dari mana, tapi sepertinya ada satu pertanyaan yang sudah cukup mewakili apa yang ingin aku katakan.',
      'Apa pun jawaban kamu nanti, aku tetap berharap hari ulang tahun kamu menjadi hari yang menyenangkan.',
    ],
    signOff: 'Happy birthday, Bilqis.',
    signature: 'fairuzzz',
  },

  // PAGE 05 — MY WISHES FOR YOU
  wishesContent: {
    eyebrow: '04 / WISHES FOR YOU',
    heading: 'Only Good Things for You.',
    headingLines: ['Only Good', 'Things for You.'],
    intro: 'Untuk kamu, Bilqis.',
    lines: [
      'Semoga selalu sehat.',
      'Semoga selalu bahagia.',
      'Semoga banyak hal baik datang ke kehidupan kamu.',
      'Semoga apa pun yang sedang kamu usahakan bisa berjalan dengan baik.',
      'Dan semoga kamu selalu punya alasan untuk tersenyum di setiap harinya.',
    ],
    closingLine: 'You deserve all the good things.',
    closingHighlight: 'good things',
  },

  // PAGE 06 — FINALE
  finaleContent: {
    eyebrow: '05 / UNTIL THE NEXT CHAPTER',
    heading: 'Once Again, Happy Birthday.',
    headingLines: ['Once Again,', 'Happy Birthday.'],
    recipient: 'For Bilqis Aini Ibrahim.',
    signOff: 'Happy Birthday, Bilqis.',
    footerLine: 'Made with sincerity, just for you.',
    button: 'Read It Again',
  },

  // MUSIC
  musicTitle: 'Hanya UntukMu',
  // Artis diberikan pengguna 22 Des 2026.
  musicArtist: 'Ten2Five',
  // Lagu dihosting di Vercel Blob (file terlalu besar untuk ikut di-deploy lewat konektor).
  // Untuk memakai file lokal, letakkan di public/audio/birthday-track.mp3 dan ganti nilai ini menjadi '/audio/birthday-track.mp3'.
  // Jika file tidak ada atau tidak bisa dibaca, player menampilkan status unavailable.
  audioSrc: 'https://8wr3fey275ad3enm.public.blob.vercel-storage.com/Hanya%20UntukMu.mp3',
  musicTexts: {
    idle: 'A song for this little moment.',
    playing: 'Now Playing',
    paused: 'Music Paused',
    unavailable: 'Music unavailable',
  },
} as const

/**
 * Penjaga teks terkunci (hanya saat development): pecahan baris tidak boleh mengubah kata-kata pesan utama.
 */
if (import.meta.env.DEV) {
  const joined = birthdayContent.storyContent.letter.messageLines.join(' ')
  if (joined !== mainMessage) {
    console.error('[birthday-content] messageLines tidak sama dengan mainMessage:', joined)
  }
  if (!mainMessage.includes(birthdayContent.storyContent.letter.messageHighlight)) {
    console.error('[birthday-content] messageHighlight tidak ditemukan di mainMessage')
  }

  // Pemecahan baris heading hanya untuk tata letak: digabung dengan spasi harus sama dengan heading,
  // dan frasa sorot harus ada di dalamnya.
  const sections = [
    birthdayContent.coverContent,
    birthdayContent.greetingContent,
    birthdayContent.storyContent,
    birthdayContent.letterContent,
    birthdayContent.wishesContent,
    birthdayContent.finaleContent,
  ]
  for (const section of sections) {
    const lines = 'headingLines' in section ? section.headingLines : null
    if (lines && lines.join(' ') !== section.heading) {
      console.error('[birthday-content] headingLines tidak sama dengan heading:', section.heading)
    }
    const hl = 'headingHighlight' in section ? section.headingHighlight : null
    if (hl && !section.heading.includes(hl)) {
      console.error('[birthday-content] headingHighlight tidak ditemukan di heading:', section.heading)
    }
  }
  const { closingLine, closingHighlight } = birthdayContent.wishesContent
  if (!closingLine.includes(closingHighlight)) {
    console.error('[birthday-content] closingHighlight tidak ditemukan di closingLine')
  }
}

export type BirthdayContent = typeof birthdayContent
