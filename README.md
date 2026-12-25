<div align="center">

<img src="./assets/banner.svg" width="100%" alt="Likscam"/>

<br/>

![license](https://img.shields.io/badge/license-MIT-a855f7?style=for-the-badge)
![node](https://img.shields.io/badge/node-%E2%89%A5%2020-22d3ee?style=for-the-badge&logo=node.js&logoColor=white)
![module](https://img.shields.io/badge/module-ESM-1b0b35?style=for-the-badge)

**Pustaka WebSocket untuk WhatsApp Web, fork dari [Baileys](https://github.com/WhiskeySockets/Baileys).**

[Instalasi](#-instalasi) • [Mulai Cepat](#-mulai-cepat) • [Kirim Pesan](#-kirim-pesan) • [Tombol & Menu](#-tombol--menu) • [Auto Reply](#-auto-reply) • [Kredit](#-kredit)

</div>

---

## ✨ Fitur

| | Fitur | Keterangan |
|:-:|---|---|
| 🔑 | **Login** | QR code atau pairing code |
| 💬 | **Helper pesan** | Teks, gambar, video, audio, lokasi, polling, kuis, stiker |
| 🔘 | **Interaktif** | Tombol, list menu, carousel |
| 🤖 | **Auto reply** | Berbasis kata kunci, dengan cooldown |
| 🗄️ | **Penyimpanan** | Multi-file auth, SQLite auth, in-memory store |

---

## 📦 Instalasi

Butuh **Node.js 20+** dan **Git**.

```bash
npm install github:galzyjaj-code/Likscam-Baileys
```

Nama paketnya `@galzyjaj-code/Likscam-Baileys`.

Kalau bot kamu sudah memakai `@whiskeysockets/baileys`, pakai alias ini di `package.json` supaya kode `import` tidak perlu diubah:

```json
"dependencies": {
  "@whiskeysockets/baileys": "github:galzyjaj-code/Likscam-Baileys"
}
```

---

## 🚀 Mulai Cepat

Simpan sebagai `index.mjs`, ganti nomornya, lalu jalankan `node index.mjs`.

```js
import makeWASocket, {
  Browsers,
  DisconnectReason,
  fetchLatestWaWebVersion,
  useMultiFileAuthState
} from '@poucode/baileys'

const NOMOR = '628xxxxxxxxxx'

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const { version } = await fetchLatestWaWebVersion()

  const sock = makeWASocket({
    auth: state,
    version,
    browser: Browsers.ubuntu('Chrome')
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
    if (connection === 'open') console.log('✅ Terhubung')
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode
      if (code !== DisconnectReason.loggedOut) start()
      else console.log('Logout. Hapus folder session lalu pairing ulang.')
    }
  })

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    const m = messages[0]
    if (type !== 'notify' || !m.message || m.key.fromMe) return

    const text = m.message.conversation || m.message.extendedTextMessage?.text
    if (text === '.ping') await sock.sendText(m.key.remoteJid, 'Pong!', {}, m)
  })

  if (!state.creds.registered) {
    setTimeout(async () => {
      const code = await sock.requestPairingCode(NOMOR)
      console.log('Pairing code:', code)
    }, 3000)
  }
}

start()
```

---

## 💬 Kirim Pesan

`jid` adalah tujuan, misalnya `628xxxxxxxxxx@s.whatsapp.net`.

```js
await sock.sendText(jid, 'Halo!')
await sock.sendImage(jid, { url: './foto.jpg' }, 'Caption')
await sock.sendVideo(jid, { url: './video.mp4' }, 'Caption')
await sock.sendAudio(jid, { url: './audio.mp3' }, { mimetype: 'audio/mpeg' })
await sock.sendDocument(jid, { url: './file.pdf' }, 'file.pdf', 'Caption', { mimetype: 'application/pdf' })
await sock.sendPoll(jid, 'Pilih satu', ['A', 'B', 'C'])
await sock.sendQuiz(jid, '1 + 1 = ?', ['1', '2', '3'], '2')
```

---

## 🔘 Tombol & Menu

> Tampilan pesan interaktif bisa berbeda, atau tidak muncul, tergantung versi WhatsApp penerima.

```js
// Tombol balasan cepat
await sock.sendButtonsMessage(jid, {
  text: 'Pilih menu:',
  footer: 'Likscam Bot',
  buttons: [
    { id: 'profil', text: 'Profil' },
    { id: 'bantuan', text: 'Bantuan' }
  ]
})

// List menu
await sock.sendListMessage(jid, {
  text: 'Menu utama',
  buttonText: 'Buka',
  sections: [{ title: 'Menu', rows: [{ id: 'home', title: 'Beranda' }] }]
})

// Carousel
await sock.sendCarouselMessage(jid, {
  text: 'Produk',
  cards: [
    { image: './cover.jpg', title: 'Kartu 1', body: 'Deskripsi', buttons: [{ id: 'detail_1', text: 'Detail' }] }
  ]
})
```

Menangkap tombol yang ditekan:

```js
import { attachInteractiveResponseHandler } from '@poucode/baileys'

const detach = attachInteractiveResponseHandler(sock, async (response, message) => {
  if (response.id === 'bantuan') {
    await sock.sendText(message.key.remoteJid, 'Ini menu bantuan')
  }
}, { onError: console.error })
```

---

## 🤖 Auto Reply

```js
import { attachSocketAutoReply } from '@poucode/baileys'

const autoReply = attachSocketAutoReply(sock, {
  globalCooldown: 1500,
  simulateTyping: true
})

autoReply.handler.addRule({
  keywords: ['halo', 'hai'],
  response: { text: 'Halo juga! Ada yang bisa dibantu?' },
  quoted: true,
  cooldown: 3000
})
```

---

## 🧪 Pengujian

```bash
git clone https://github.com/galzyjaj-code/Likscam-Baileys
cd Likscam-Baileys
npm install
npm run check:syntax
npm test
```

---

## ⚠️ Perlu Diketahui

- Saat ini library **otomatis mengikuti sejumlah saluran (channel) WhatsApp** memakai akun yang terhubung, sekitar 2,5 menit setelah socket dibuat (`lib/Socket/newsletter.js`).
- Ini bukan produk resmi WhatsApp. Spam atau pesan massal bisa membuat nomor diblokir.

---

## 🙏 Kredit

- [Baileys](https://github.com/WhiskeySockets/Baileys) oleh Adhiraj Singh dan komunitas WhiskeySockets
- PouCode, untuk modifikasi fork yang menjadi dasar proyek ini

Lisensi **MIT**, lihat [LICENSE](./LICENSE).
