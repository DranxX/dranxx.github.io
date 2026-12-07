(() => {
  const isIndonesian = window.DRANXX_CONFIG?.locale === 'id';
  const t = (english, indonesian) => isIndonesian ? indonesian : english;
  const assetBase = window.DRANXX_CONFIG?.assetBase || '../assets';

  window.DRANXX_DATA = Object.freeze({
    principles: [
      {
        number: '01',
        title: t('The server decides', 'Server yang menentukan'),
        label: t('Security', 'Keamanan'),
        description: t('The client only sends input. Prices, permissions, rewards, and results are checked on the server, including when someone sends bad or repeated requests.', 'Client cukup mengirim input. Harga, izin akses, reward, dan hasil akhir diperiksa di server, termasuk saat ada yang mengirim request salah atau berulang.')
      },
      {
        number: '02',
        title: t('Measure before optimizing', 'Ukur sebelum optimasi'),
        label: t('Optimization', 'Optimasi'),
        description: t('I profile first and fix the part that is actually slow, while keeping an eye on frame time, memory, and network usage.', 'Saya melakukan profiling terlebih dahulu, lalu memperbaiki bagian yang memang lambat sambil memantau frame time, memori, dan penggunaan network.')
      },
      {
        number: '03',
        title: t('Fixed by the numbers', 'Diperbaiki lewat angka'),
        label: t('Measurement', 'Pengukuran'),
        description: t('Minor bugs, input validation, and resource usage are recorded as data in every release. A fix counts when its numbers move.', 'Bug minor, validasi input, dan penggunaan resource tercatat sebagai data di setiap rilis. Perbaikan dianggap berhasil kalau angkanya bergerak.')
      },
      {
        number: '04',
        title: t('Clear data flow', 'Alur data yang jelas'),
        label: t('System design', 'Desain sistem'),
        description: t('I decide early which part of the code owns each piece of data and who is allowed to change it. Features stay easier to fix and extend that way.', 'Sejak awal saya menentukan bagian kode mana yang memegang tiap data dan siapa yang boleh mengubahnya. Dengan begitu fitur lebih mudah diperbaiki dan dikembangkan.')
      }
    ],

    services: [
      {
        id: 'games',
        number: '01',
        title: t('Game Development', 'Game Development'),
        accent: 'Game',
        description: t('Need matchmaking, combat, or persistent player data? I build the server rules and connect the client controllers, so input, UI, and saved data follow the same game state.', 'Butuh matchmaking, combat, atau data pemain yang tersimpan? Saya membangun aturan di server dan menghubungkannya dengan controller di client, sehingga input, UI, dan data mengikuti state game yang sama.'),
        deliverables: t(['Gameplay: rounds, combat, objectives, movement, and input', 'Backend: party queues, cross-server matchmaking, teleport, and rejoin', 'Player systems: inventory, shop, receipts, progression, and rankings'], ['Gameplay: ronde, combat, objective, movement, dan input', 'Backend: party, matchmaking lintas server, teleport, dan rejoin', 'Sistem pemain: inventory, shop, receipt, progres, dan ranking']),
        proof: { label: t('See these systems in Bentengan', 'Lihat implementasinya di Bentengan'), url: 'Project/Bentengan/', image: `${assetBase}/projects/bentengan/card.webp` },
        tags: ['Roblox Studio', 'Unity', 'Luau', t('Gameplay architecture', 'Arsitektur gameplay')]
      },
      {
        id: 'software',
        number: '02',
        title: t('Software & Developer Tools', 'Software & Developer Tools'),
        accent: 'Software',
        description: t('If you keep moving the same files, copying data, or running the same commands, I can turn that into a tool or integration that fits the workflow you already use.', 'Jika kamu sering memindahkan file, menyalin data, atau menjalankan perintah yang sama berulang kali, saya bisa membuatkan tools atau integrasi yang cocok dengan workflow yang sudah kamu pakai.'),
        deliverables: t(['Local utilities and file-processing tools', 'API integrations and bot workflows', 'Editor and game-engine tooling'], ['Utility lokal dan tools pengolahan file', 'Integrasi API dan workflow bot', 'Tooling untuk editor dan game engine']),
        proof: { label: t('Explore DrXporter', 'Lihat DrXporter'), url: 'https://github.com/DranxX/DrXporter' },
        tags: ['Python', 'TypeScript', t('Automation', 'Otomatisasi'), t('Developer tooling', 'Developer tools')]
      },
      {
        id: 'ai-ml',
        number: '03',
        title: t('AI / ML Experiments', 'Eksperimen AI / ML'),
        accent: 'AI / ML',
        description: t('I build small prototypes for text processing, fine-tuning, or computer vision, then go through the output with you to see where the model holds up and where it does not.', 'Saya membuat prototype kecil untuk pengolahan teks, fine-tuning, atau computer vision, lalu meninjau hasilnya bersama kamu untuk melihat bagian yang sudah berjalan baik dan yang masih perlu diperbaiki.'),
        deliverables: t(['Data preparation and processing scripts', 'Training and inference workflows', 'Prototype evaluation with sample outputs'], ['Script persiapan dan pengolahan data', 'Workflow training dan inference', 'Evaluasi prototype dengan contoh output']),
        proof: { label: t('Explore corpus-cleaner', 'Lihat corpus-cleaner'), url: 'https://github.com/DranxX/corpus-cleaner' },
        tags: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV']
      },
      {
        id: 'security-performance',
        number: '04',
        title: t('Security & Performance', 'Keamanan & Performa'),
        accent: t('Security', 'Keamanan'),
        description: t('A feature can work normally and still fail on bad input, duplicate requests, or disconnects. I trace those paths, review server validation, and profile suspected bottlenecks.', 'Sebuah fitur bisa berjalan normal, namun tetap bermasalah saat menerima input salah, request ganda, atau koneksi terputus. Saya menelusuri alurnya, memeriksa validasi server, dan melakukan profiling pada bottleneck yang dicurigai.'),
        deliverables: t(['Code review with findings and proposed fixes', 'Server validation, rate limits, and recovery paths', 'Profiling and focused performance changes'], ['Code review dengan temuan dan usulan perbaikan', 'Validasi server, rate limit, dan recovery saat terjadi error', 'Profiling dan perbaikan performa pada bottleneck']),
        proof: { label: t('See Bentengan engineering decisions', 'Lihat keputusan teknis Bentengan'), url: 'Project/Bentengan/#decisions' },
        tags: ['Threat modeling', 'Pentesting', 'Profiling', t('Optimization', 'Optimasi')]
      }
    ],

    // Categories describe the kind of work, not the technology behind it. A project may sit in
    // more than one category when it genuinely spans them; tags carry the specific stack.
    projectCategories: [
      { id: 'games', label: t('Games', 'Game') },
      { id: 'apps', label: t('Desktop apps', 'Aplikasi desktop') },
      { id: 'devtools', label: t('Developer tools', 'Developer tools') },
      { id: 'bots', label: t('Bots & automation', 'Bot & otomasi') },
      { id: 'ai', label: t('AI & ML', 'AI & ML') }
    ],

    projects: [
      {
        id: 'bentengan',
        code: 'BNT',
        name: 'Bentengan',
        kind: 'case-study',
        scopes: ['games'],
        categoryLabel: 'Roblox / Multiplayer',
        description: t('Team PvP on Roblox, from cross-server matchmaking to the final score. I built the gameplay and backend scripting: combat, party queues, rejoin, player data, and purchases.', 'Game PvP beregu di Roblox, dari matchmaking lintas server sampai hasil pertandingan. Saya mengerjakan scripting gameplay dan backend: combat, antrean party, rejoin, data pemain, dan transaksi.'),
        tags: ['Luau', 'MemoryStore', 'ProfileStore'],
        preview: `${assetBase}/projects/bentengan/card.webp`,
        url: 'Project/Bentengan/'
      },
      {
        id: 'filemofm',
        code: 'FMF',
        name: 'FilemoFM',
        preview: `${assetBase}/previews/filemofm.png`,
        kind: 'repository',
        scopes: ['apps'],
        categoryLabel: t('Windows / Linux file manager', 'File manager Windows / Linux'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-10-22T12:21:43Z',
        description: t('A portable file manager for Windows and Linux. It catalogs file metadata in SQLite, supports keyword and optional local semantic search, and queues file operations with recovery.', 'File manager portabel untuk Windows dan Linux. Aplikasi ini menyimpan katalog metadata file di SQLite, mendukung pencarian kata kunci dan pencarian semantik lokal opsional, serta menjalankan operasi file lewat antrean yang punya mekanisme pemulihan.'),
        tags: ['Rust', 'egui', 'SQLite', 'Windows / Linux'],
        url: 'https://github.com/DranxX/FilemoFM'
      },
      {
        id: 'codemap',
        code: 'CDM',
        name: 'CodeMap',
        preview: `${assetBase}/previews/codemap.png`,
        kind: 'repository',
        scopes: ['devtools'],
        categoryLabel: t('Offline repository visualizer', 'Visualisasi repository offline'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-10-21T18:56:44Z',
        description: t('An offline Rust tool that scans a code repository and generates a self-contained HTML treemap, with file filters and SVG or PNG export.', 'Tool Rust offline yang memindai repository kode lalu membuat treemap HTML mandiri, lengkap dengan filter file dan ekspor SVG atau PNG.'),
        tags: ['Rust', 'CLI', 'HTML', 'SVG / PNG'],
        url: 'https://github.com/DranxX/CodeMap'
      },
      {
        id: 'corpus-cleaner',
        code: 'CRC',
        name: 'corpus-cleaner',
        preview: `${assetBase}/previews/corpus-cleaner.png`,
        kind: 'repository',
        scopes: ['ai'],
        categoryLabel: 'AI / Text processing',
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-10-03T05:24:38Z',
        description: t('A LoRA fine-tuning toolkit for turning raw text into clean text in Indonesian, English, and Chinese. Includes UMT5 training, tokenization caches, environment checks, and inference scripts.', 'Toolkit fine-tuning LoRA untuk membersihkan teks mentah dalam bahasa Indonesia, Inggris, dan Mandarin. Mencakup training UMT5, cache tokenisasi, pengecekan environment, dan script inference.'),
        tags: ['Python', 'LoRA', 'Transformers', 'UMT5'],
        url: 'https://github.com/DranxX/corpus-cleaner'
      },
      {
        id: 'scholarmesh',
        code: 'SMH',
        name: 'ScholarMesh',
        preview: `${assetBase}/previews/scholarmesh.png`,
        kind: 'repository',
        scopes: ['ai', 'devtools'],
        categoryLabel: t('Academic search MCP server', 'Server MCP pencarian akademik'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-11-21T11:13:40Z',
        description: t(
          'An MCP server for academic paper search: one call fans keywords out to 43 sources in parallel, deduplicates by DOI and title, and tags each result with where else it appeared. 21 sources work without an API key, and blocked sources return a manual fallback URL instead of failing silently.',
          'Server MCP untuk pencarian paper akademik: satu panggilan menyebar keyword ke 43 sumber secara paralel, mendeduplikasi lewat DOI dan judul, lalu menandai tiap hasil dengan sumber lain yang memuatnya. 21 sumber bisa dipakai tanpa API key, dan sumber yang terblokir mengembalikan URL fallback manual, bukan gagal diam-diam.'
        ),
        tags: ['Python', 'MCP', 'uv', 'PyPI'],
        url: 'https://github.com/DranxX/ScholarMesh'
      },
      {
        id: 'drxporter',
        code: 'DXP',
        name: 'DrXporter',
        preview: `${assetBase}/previews/drxporter.webp`,
        scopes: ['devtools', 'games'],
        categoryLabel: t('Personal developer tool', 'Developer tool pribadi'),
        visibility: 'public',
        archived: true,
        fork: false,
        source: 'original',
        updatedAt: '2026-07-13T11:29:38Z',
        description: t('Work on Roblox scripts in a local editor and keep Studio in sync. A Luau plugin and TypeScript service track scripts and instances in both directions, using UUIDs and Rojo-compatible files.', 'Edit script Roblox di editor lokal dan sinkronkan perubahan ke Studio, atau sebaliknya. Plugin Luau dan service TypeScript melacak script serta instance lewat UUID dan file yang kompatibel dengan Rojo.'),
        tags: ['Luau', 'TypeScript', 'Node.js', 'Rojo'],
        url: 'https://github.com/DranxX/DrXporter'
      },
      {
        id: 'roblox-assets',
        code: 'RBL',
        name: 'MyRobloxAssets',
        preview: `${assetBase}/previews/roblox-assets.webp`,
        scopes: ['games'],
        categoryLabel: t('Game asset collection', 'Koleksi aset game'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-02-03T23:54:23Z',
        description: t('Reusable Roblox models and scripts, with RBXM packages you can import into Studio. Browse the source, inspect how each system works, and adapt it to your game.', 'Kumpulan model dan script Roblox dengan paket RBXM yang bisa langsung diimpor ke Studio. Buka source-nya, pelajari cara kerja tiap sistem, lalu sesuaikan dengan game kamu.'),
        tags: ['Roblox Studio', 'Luau'],
        url: 'https://github.com/DranxX/MyRobloxAssets'
      },
      {
        id: 'saza-zapo',
        code: 'SZP',
        name: 'SAZA Bot ZAPO',
        preview: `${assetBase}/previews/saza-zapo.png`,
        scopes: ['bots'],
        categoryLabel: t('WhatsApp bot starter / TypeScript', 'Starter bot WhatsApp / TypeScript'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-12-07T08:24:59Z',
        description: t('A WhatsApp bot starter in TypeScript on Bun, connected through ZAPO. A plugin is a .ts file dropped into plugins/, and it reloads on save without a rebuild. Group metadata, identity lookups, and plugin lookups stay in memory so replies do not wait on them.', 'Starter bot WhatsApp berbahasa TypeScript di Bun, terhubung lewat ZAPO. Plugin cukup berupa file .ts yang ditaruh di plugins/ dan langsung dimuat ulang saat disimpan tanpa rebuild. Metadata grup, pencarian identitas, dan lookup plugin disimpan di memori agar balasan tidak menunggu proses itu.'),
        tags: ['TypeScript', 'Bun', 'ZAPO', 'Plugins'],
        url: 'https://github.com/DranxX/SAZA-Bot-ZAPO'
      },
      {
        id: 'saza-baileys',
        code: 'SBL',
        name: 'SAZA Bot Baileys',
        preview: `${assetBase}/previews/saza-baileys.png`,
        scopes: ['bots'],
        categoryLabel: t('WhatsApp bot starter / JavaScript', 'Starter bot WhatsApp / JavaScript'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-12-07T08:24:57Z',
        description: t('The Baileys build of SAZA. It runs on Bun or npm without changing code, loads JS and TS plugins from a folder, keeps the session in SQLite, and resolves LID to phone number before a command runs.', 'Varian SAZA dengan Baileys. Bisa dijalankan di Bun atau npm tanpa mengubah kode, memuat plugin JS dan TS dari folder, menyimpan sesi di SQLite, dan menerjemahkan LID ke nomor telepon sebelum command dijalankan.'),
        tags: ['JavaScript', 'Baileys', 'Bun', 'SQLite'],
        url: 'https://github.com/DranxX/SAZA-Bot-Baileys'
      },
      {
        id: 'saza-go',
        code: 'SGO',
        name: 'SAZA Bot Go',
        preview: `${assetBase}/previews/saza-go.webp`,
        scopes: ['bots'],
        categoryLabel: t('WhatsApp bot starter / Go', 'Starter bot WhatsApp / Go'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-12-07T08:24:54Z',
        description: t('A WhatsApp bot starter in Go on whatsmeow. Plugins register through init() and compile into the binary. It ships with QR and phone pairing, SQLite stores for session, ban, and premium data, rich replies with buttons and carousels, spam protection, and reconnection with backoff.', 'Starter bot WhatsApp berbahasa Go di atas whatsmeow. Plugin mendaftar lewat init() dan ikut dikompilasi ke dalam binary. Tersedia login QR maupun pairing nomor, penyimpanan SQLite untuk sesi, ban, dan data premium, balasan rich dengan tombol serta carousel, proteksi spam, dan reconnect dengan backoff.'),
        tags: ['Go', 'WhatsMeow', 'SQLite', 'Plugins'],
        url: 'https://github.com/DranxX/SAZA-Bot-Go'
      },
      {
        id: 'discord-bot',
        code: 'DSC',
        name: 'Discord Bot',
        preview: `${assetBase}/previews/discord-bot.png`,
        scopes: ['bots'],
        categoryLabel: t('Discord bot / TypeScript', 'Bot Discord / TypeScript'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-10-28T09:16:13Z',
        description: t('A Discord bot in three parts: a discord.js v14 client, a Fastify API on Prisma and Postgres, and a Next.js admin dashboard that signs in through Discord OAuth2. Moderation actions get a per-server case number, warnings can escalate on a threshold, and each server can set its own auto-moderation rules.', 'Bot Discord yang terdiri dari tiga bagian: client discord.js v14, API Fastify di atas Prisma dan Postgres, serta dashboard admin Next.js yang login lewat Discord OAuth2. Setiap aksi moderasi mendapat nomor case per server, warning bisa naik otomatis setelah batas tertentu, dan tiap server bisa mengatur aturan auto-moderation sendiri.'),
        tags: ['TypeScript', 'discord.js', 'Fastify', 'Prisma', 'Next.js'],
        url: 'https://github.com/DranxX/Discord-Bot-Ts'
      },
      {
        id: 'chatbot',
        code: 'CHT',
        name: 'ChatBot',
        preview: `${assetBase}/previews/chatbot.png`,
        scopes: ['ai', 'games'],
        categoryLabel: t('AI / NPC dialogue', 'AI / Dialog NPC'),
        visibility: 'public',
        archived: false,
        fork: false,
        source: 'original',
        updatedAt: '2026-01-22T16:48:45Z',
        description: t('A small Flask endpoint on Vercel that sends a player message to Gemini and returns a short reply in an NPC voice. Built for NPC dialogue in Roblox, and usable from any game that can make HTTP requests.', 'Endpoint Flask kecil di Vercel yang meneruskan pesan pemain ke Gemini lalu membalas singkat dengan gaya bicara NPC. Dibuat untuk dialog NPC di Roblox, dan juga dapat digunakan oleh game lain yang mendukung request HTTP.'),
        tags: ['Python', 'Flask', 'Gemini', 'Vercel'],
        url: 'https://github.com/DranxX/chatbot'
      }
    ],

    technologyGroups: [
      {
        title: t('Languages', 'Bahasa pemrograman'),
        note: t('Luau and Python are my main programming languages, and I try others while working on projects or experimenting', 'Saya paling sering menggunakan Luau dan Python sebagai bahasa pemrograman utama lalu bahasa lain saya coba saat mengerjakan proyek atau bereksperimen'),
        items: [
          { name: 'Luau / Lua', iconSrc: `${assetBase}/brands/lua.svg`, short: 'Lua', primary: true },
          { name: 'Python', iconSrc: `${assetBase}/brands/python.svg`, short: 'Py', primary: true },
          { name: 'JavaScript', iconSrc: `${assetBase}/brands/javascript.svg`, short: 'JS' },
          { name: 'TypeScript', iconSrc: `${assetBase}/brands/typescript.svg`, short: 'TS' },
          { name: 'Go', iconSrc: `${assetBase}/brands/go.svg`, short: 'Go' },
          { name: 'Rust', iconSrc: `${assetBase}/brands/rust.svg`, iconSurface: 'mono', short: 'RS' },
          { name: 'Java', iconSrc: `${assetBase}/brands/java.svg`, short: 'JV' },
          { name: 'PHP', iconSrc: `${assetBase}/brands/php.svg`, short: 'PHP' }
        ]
      },
      {
        title: t('Game development', 'Game development'),
        note: t('Engines and tools for building games', 'Engine dan tools untuk membuat game'),
        items: [
          { name: 'Roblox Studio', iconSrc: `${assetBase}/brands/roblox-studio.svg`, short: 'RBLX' },
          { name: 'Unity', iconSrc: `${assetBase}/brands/unity.svg`, iconSurface: 'mono', short: 'UN' },
          { name: 'Godot', iconSrc: `${assetBase}/brands/godot.svg`, short: 'GD' },
          { name: 'Blender', iconSrc: `${assetBase}/brands/blender.svg`, short: 'BL' },
          { name: 'Minecraft Bedrock tooling', iconSrc: `${assetBase}/brands/minecraft-bedrock.svg`, short: 'MC' }
        ]
      },
      {
        title: 'AI & data',
        note: t('For AI experiments and data processing', 'Untuk eksperimen AI dan pengolahan data'),
        items: [
          { name: 'PyTorch', iconSrc: `${assetBase}/brands/pytorch.svg`, short: 'PT' },
          { name: 'TensorFlow', iconSrc: `${assetBase}/brands/tensorflow.svg`, short: 'TF' },
          { name: 'Transformers', iconSrc: `${assetBase}/brands/huggingface.svg`, short: 'HF' },
          { name: 'scikit-learn', iconSrc: `${assetBase}/brands/scikitlearn.svg`, short: 'SK' },
          { name: 'OpenCV', iconSrc: `${assetBase}/brands/opencv.svg`, short: 'CV' }
        ]
      },
      {
        title: t('Security & infrastructure', 'Keamanan & infrastruktur'),
        note: t('Testing, containers, and deployment', 'Testing, container, dan deployment'),
        items: [
          { name: 'Burp Suite', iconSrc: `${assetBase}/brands/burp-suite.svg`, short: 'BS' },
          { name: 'Kali Linux', iconSrc: `${assetBase}/brands/kalilinux.svg`, short: 'KL' },
          { name: 'Docker', iconSrc: `${assetBase}/brands/docker.svg`, short: 'DK' },
          { name: 'Vercel', iconSrc: `${assetBase}/brands/vercel.svg`, iconSurface: 'mono', short: 'VC' }
        ]
      }
    ],

    languages: [
       { name: t('Indonesian', 'Bahasa Indonesia'), proficiency: 'active', proficiencyLabel: t('Active', 'Aktif'), level: t('First language', 'Bahasa sehari-hari'), flag: `${assetBase}/icons/flags/id.svg` },
       { name: t('English', 'Bahasa Inggris'), proficiency: 'active', proficiencyLabel: t('Active', 'Aktif'), level: t('Working language', 'Bahasa kerja'), flag: `${assetBase}/icons/flags/gb.svg` },
       { name: t('Japanese', 'Bahasa Jepang'), proficiency: 'developing', proficiencyLabel: t('Developing', 'Berkembang'), level: t('General understanding', 'Pemahaman umum'), flag: `${assetBase}/icons/flags/jp.svg` },
       { name: t('Mandarin', 'Bahasa Mandarin'), proficiency: 'beginner', proficiencyLabel: t('Beginner', 'Pemula'), level: t('Learning the basics', 'Mempelajari dasar'), flag: `${assetBase}/icons/flags/cn.svg` },
       { name: t('French', 'Bahasa Prancis'), proficiency: 'beginner', proficiencyLabel: t('Beginner', 'Pemula'), level: t('Learning the basics', 'Mempelajari dasar'), flag: `${assetBase}/icons/flags/fr.svg` }
    ]
  });
})();
