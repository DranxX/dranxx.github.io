(() => {
  const isIndonesian = window.DRANXX_CONFIG?.locale === 'id';
  const t = (english, indonesian) => isIndonesian ? indonesian : english;
  const assetBase = window.DRANXX_CONFIG?.assetBase || '../assets';

  const currentVersion = (releasedAt, note) => ({
    id: 'current',
    version: 'Stable',
    channel: 'stable',
    releasedAt,
    note,
    published: true
  });

  // Shared by every MyRobloxAssets package: RBXM setup steps, usage terms, and card mark.
  const robloxPackage = {
    sourceId: 'myRobloxAssets',
    mark: 'RBLX',
    installation: t(
      ['Download the RBXM file.', 'Open Roblox Studio and choose Insert from File in Explorer.', 'Move the included instances into the appropriate services.', 'Review configuration and scripts before using the package in a live game.'],
      ['Download file RBXM.', 'Buka Roblox Studio, lalu pilih Insert from File di Explorer.', 'Pindahkan instance ke service yang sesuai.', 'Periksa pengaturan dan script sebelum digunakan dalam game yang sudah dirilis.']
    ),
    terms: t(
      'Free for personal and commercial projects. You may modify the package, but must credit @TheDranxX. Do not resell it as your own work.',
      'Gratis untuk proyek pribadi maupun komersial dan boleh dimodifikasi. Cantumkan kredit @TheDranxX. Paket ini tidak boleh dijual ulang sebagai aset buatanmu sendiri.'
    )
  };

  window.DRANXX_RESOURCES = Object.freeze({
    // Broad areas of work, not file types. A model, a corpus, and a dataset all sit under
    // AI & ML; the format and technique live in each item's tags and category label.
    categories: [
      { id: 'all', label: t('All resources', 'Semua resource') },
      { id: 'ai', label: t('AI & ML', 'AI & ML') },
      { id: 'games', label: t('Game systems', 'Sistem game') },
      { id: 'devtools', label: t('Developer tools', 'Developer tools') }
    ],
    items: [
      {
        id: 'fed-1-320m',
        name: 'FED-1-320M',
        category: 'ai',
        categoryLabel: t('Decision model / Hugging Face', 'Model keputusan / Hugging Face'),
        description: t(
          'A 321.7M parameter decision model. It reads one input state and a set of typed questions, then returns a probability distribution for every option in a single forward pass, without generating text.',
          'Model keputusan 321,7 juta parameter. Model membaca satu input state dan sekumpulan pertanyaan bertipe, lalu mengembalikan distribusi probabilitas untuk setiap opsi dalam satu forward pass, tanpa menghasilkan teks.'
        ),
        detail: t(
          'The encoder is mmBERT with 22 layers and 768 hidden size, extended to a 32,768 token context with YaRN. A two-layer marker-attention head scores the options you pass at inference time, so the label set can change between requests without retraining. Question types are choice, score, and noul. On the typed-decisions test split it reaches 0.3850 accuracy and 0.6658 KL against the gold distribution, with 18.82 ms p50 latency on an H100 at batch size 1.',
          'Encodernya mmBERT dengan 22 layer dan hidden size 768, diperluas ke konteks 32.768 token memakai YaRN. Head marker-attention dua layer menilai opsi yang diberikan saat inference, sehingga kumpulan label bisa berubah antar request tanpa training ulang. Tipe pertanyaannya choice, score, dan noul. Pada test split typed-decisions, akurasinya 0,3850 dan KL 0,6658 terhadap distribusi gold, dengan latensi p50 18,82 ms di H100 pada batch size 1.'
        ),
        tags: ['Transformers', 'safetensors', t('Zero-shot classification', 'Klasifikasi zero-shot'), 'Apache 2.0'],
        action: 'model',
        externalUrl: 'https://huggingface.co/DranxX/FED-1-320M',
        sourceUrl: 'https://huggingface.co/DranxX/FED-1-320M',
        sourceBrand: 'huggingface',
        icon: `${assetBase}/brands/huggingface.svg`,
        format: 'safetensors',
        published: true,
        latestVersionId: 'current',
        versions: [{
          id: 'current',
          version: 'v1',
          channel: 'stable',
          releasedAt: '2026-12-07',
          note: t('First public release on Hugging Face.', 'Rilis publik pertama di Hugging Face.'),
          published: true
        }]
      },
      {
        id: 'adjustable-coil',
        name: 'Adjustable Coil',
        category: 'games',
        categoryLabel: t('Roblox tool', 'Tool Roblox'),
        description: t('A coil model with configurable settings, ready to import into Roblox Studio.', 'Model coil dengan pengaturan yang bisa disesuaikan, siap diimpor ke Roblox Studio.'),
        detail: t('Start with the included model and scripts, then adjust the coil settings for your game.', 'Gunakan model dan script yang tersedia, lalu sesuaikan pengaturan coil dengan kebutuhan game kamu.'),
        tags: ['Roblox Studio', 'RBXM', 'Tool'],
        ...robloxPackage,
        sourcePath: 'AdjustableCoilByTheDranxX.rbxm',
        fileName: 'AdjustableCoilByTheDranxX.rbxm',
        icon: null,
        published: true,
        latestVersionId: 'current',
        versions: [currentVersion('2026-01-23', t('Public build from the repository.', 'Build publik dari repositori.'))]
      },
      {
        id: 'blind-box',
        name: 'Blind Box',
        category: 'games',
        categoryLabel: t('Reward system', 'Sistem reward'),
        description: t('A compact blind-box system to study and adapt in Roblox Studio.', 'Sistem blind box ringkas untuk dipelajari dan disesuaikan di Roblox Studio.'),
        detail: t('This package is learning material. Review its structure and settings before adding it to the economy of a live game.', 'Paket ini ditujukan untuk belajar. Periksa struktur dan pengaturannya sebelum dipakai dalam sistem ekonomi game yang sudah dirilis.'),
        tags: ['Roblox Studio', 'RBXM', t('Learning', 'Untuk belajar')],
        ...robloxPackage,
        sourcePath: 'BlindBoxByTheDranxX[ForLearningUse!].rbxm',
        fileName: 'BlindBoxByTheDranxX[ForLearningUse!].rbxm',
        icon: null,
        published: true,
        latestVersionId: 'current',
        versions: [currentVersion('2026-01-23', t('Learning build from the repository.', 'Build untuk belajar dari repositori.'))]
      },
      {
        id: 'chat-system',
        name: 'Chat System',
        category: 'games',
        categoryLabel: t('Communication system', 'Sistem komunikasi'),
        description: t('A chat-system model to inspect and adapt for your Roblox game.', 'Model sistem chat yang bisa dipelajari dan disesuaikan untuk game Roblox kamu.'),
        detail: t('Import the model, review its instances and scripts, then configure it for how players communicate in your game.', 'Impor modelnya, periksa instance dan script yang tersedia, lalu sesuaikan pengaturannya dengan cara pemain berkomunikasi di game kamu.'),
        tags: ['Roblox Studio', 'RBXM', 'Chat'],
        ...robloxPackage,
        sourcePath: 'ChatSystemByTheDranxX.rbxm',
        fileName: 'ChatSystemByTheDranxX.rbxm',
        icon: null,
        published: true,
        latestVersionId: 'current',
        versions: [currentVersion('2026-02-03', t('Public build restored in the repository.', 'Build publik yang dipulihkan di repositori.'))]
      },
      {
        id: 'global-message',
        name: 'Global Message',
        category: 'games',
        categoryLabel: t('Messaging system', 'Sistem pesan'),
        description: t('A reusable global-message system for Roblox games.', 'Sistem global message yang bisa dipakai ulang di game Roblox.'),
        detail: t('Check who can send messages, how text is filtered, and how messages are delivered before using the package in a live game.', 'Periksa siapa yang boleh mengirim pesan, penyaringan teks, dan alur pengirimannya sebelum paket ini dipakai dalam game yang sudah dirilis.'),
        tags: ['Roblox Studio', 'RBXM', 'Messaging'],
        ...robloxPackage,
        sourcePath: 'GlobalMessageByTheDranxX.rbxm',
        fileName: 'GlobalMessageByTheDranxX.rbxm',
        icon: null,
        published: true,
        latestVersionId: 'current',
        versions: [currentVersion('2026-02-02', t('Public build from the repository.', 'Build publik dari repositori.'))]
      },
      {
        id: 'obfuscation-system',
        name: 'Obfuscation System',
        category: 'devtools',
        categoryLabel: 'Developer utility',
        description: t('A Luau obfuscation experiment in an RBXM package, with readable source code included.', 'Eksperimen obfuscation Luau dalam paket RBXM, dilengkapi source code yang bisa dibaca.'),
        detail: t('Use it as a developer tool and learning reference. Server authority and input validation are still needed.', 'Gunakan sebagai tool developer dan bahan belajar. Otoritas di server dan validasi input tetap diperlukan.'),
        tags: ['Roblox Studio', 'Luau', 'RBXM'],
        ...robloxPackage,
        sourcePath: 'ObfuscationSystemByTheDranxX.rbxm',
        fileName: 'ObfuscationSystemByTheDranxX.rbxm',
        icon: null,
        published: true,
        latestVersionId: 'current',
        versions: [currentVersion('2026-01-24', t('Public build with source code included.', 'Build publik yang dilengkapi source code.'))]
      },
      {
        id: 'unlimited-title-giver',
        name: 'Unlimited Tumpuk Title Giver',
        category: 'games',
        categoryLabel: t('Player title system', 'Sistem title pemain'),
        description: t('A Roblox title-giver system that displays multiple player titles in a stack.', 'Sistem title giver Roblox untuk menampilkan beberapa title pemain secara bertumpuk.'),
        detail: t('Adapt the title rules, permissions, and layout to your game.', 'Sesuaikan aturan pemberian title, izin pengguna, dan tata letaknya dengan game kamu.'),
        tags: ['Roblox Studio', 'RBXM', 'Titles'],
        ...robloxPackage,
        sourcePath: 'UnlimitedTumpukTitleGiverByTheDranxX.rbxm',
        fileName: 'UnlimitedTumpukTitleGiverByTheDranxX.rbxm',
        icon: null,
        published: true,
        latestVersionId: 'current',
        versions: [currentVersion('2026-01-26', t('Public build from the repository.', 'Build publik dari repositori.'))]
      },
      {
        id: 'scholarmesh',
        name: 'ScholarMesh',
        category: 'devtools',
        categoryLabel: t('Python / MCP server', 'Server MCP Python'),
        description: t(
          'A federated MCP server for academic paper search: 43 sources behind 50 tools, installed with uv.',
          'Server MCP terfederasi untuk pencarian paper akademik: 43 sumber di balik 50 tools, dipasang dengan uv.'
        ),
        detail: t(
          'One search call sends up to eight keywords to the sources in parallel, deduplicates by DOI and normalised title, and tags each result with the other sources that carried it. 21 sources need no API key, blocked sources return a structured response with a manual fallback URL, and repeated queries are served from a two hour SQLite cache.',
          'Satu panggilan pencarian mengirim sampai delapan keyword ke semua sumber secara paralel, mendeduplikasi lewat DOI dan judul yang dinormalisasi, lalu menandai tiap hasil dengan sumber lain yang memuatnya. 21 sumber tidak butuh API key, sumber yang terblokir mengembalikan respons terstruktur berisi URL fallback manual, dan query yang berulang dilayani dari cache SQLite dua jam.'
        ),
        tags: ['Python', 'MCP', 'uv', 'PyPI'],
        preview: `${assetBase}/previews/scholarmesh.png`,
        action: 'install',
        externalUrl: 'https://pypi.org/project/scholarmesh/',
        sourceUrl: 'https://github.com/DranxX/ScholarMesh',
        sourceBrand: 'github',
        icon: `${assetBase}/brands/python.svg`,
        installation: t(
          ['Install the package with uv: uv tool install scholarmesh', 'Add the server block to your MCP client config with command uvx and args scholarmesh', 'Restart the client, then call the search tools'],
          ['Pasang paketnya dengan uv: uv tool install scholarmesh', 'Tambahkan blok server ke config MCP client kamu dengan command uvx dan args scholarmesh', 'Restart client-nya, lalu panggil tools pencariannya']
        ),
        terms: t(
          'MIT licensed. 21 sources work without an API key, and keyed sources activate only when their environment variables are set.',
          'Lisensi MIT. 21 sumber bisa dipakai tanpa API key, dan sumber berbasis key aktif hanya jika environment variable-nya diisi.'
        ),
        format: 'Python package',
        published: true,
        latestVersionId: 'current',
        versions: [{
          id: 'current',
          version: '0.5.5',
          channel: 'stable',
          releasedAt: '2026-11-21',
          note: t('Current release on PyPI under the ScholarMesh name.', 'Rilis terbaru di PyPI dengan nama ScholarMesh.'),
          published: true
        }]
      },
      {
        id: 'typed-decisions-v1',
        name: 'Typed Decisions v1',
        category: 'ai',
        categoryLabel: t('Hugging Face dataset', 'Dataset Hugging Face'),
        description: t(
          '458,093 typed decisions across 17 sub-datasets in English and Indonesian. Every answer is a full probability distribution over options, categories, or score levels.',
          '458.093 typed decisions dalam 17 sub-dataset untuk bahasa Inggris dan Indonesia. Setiap jawaban berupa distribusi probabilitas penuh atas opsi, kategori, atau tingkat skor.'
        ),
        detail: t(
          'Use the distributions as soft targets when training decision or classification models. The 17 sub-datasets cover image and text tasks in two languages, and each row ships as JSONL.',
          'Distribusinya bisa dipakai sebagai soft target saat melatih model decision atau klasifikasi. 17 sub-datasetnya mencakup tugas image dan teks dalam dua bahasa, dan tiap barisnya tersimpan sebagai JSONL.'
        ),
        tags: ['JSONL', 'Classification', 'EN / ID'],
        action: 'open',
        externalUrl: 'https://huggingface.co/datasets/DranxX/typed-decisions-v1',
        sourceUrl: 'https://huggingface.co/datasets/DranxX/typed-decisions-v1',
        sourceBrand: 'huggingface',
        icon: `${assetBase}/brands/huggingface.svg`,
        fileName: 'typed-decisions-v1.jsonl',
        published: true,
        latestVersionId: 'current',
        versions: [{
          id: 'current',
          version: 'v1',
          channel: 'stable',
          releasedAt: '2026-11-02',
          note: t('Initial public release on Hugging Face.', 'Rilis publik pertama di Hugging Face.'),
          published: true
        }]
      },
      {
        id: 'corpus-cleaning-v1',
        name: 'Corpus Cleaning v1',
        category: 'ai',
        categoryLabel: t('Hugging Face dataset', 'Dataset Hugging Face'),
        description: t(
          'A paired dirty and clean text dataset for training text-cleaning models, in Indonesian, English, and Chinese. Over a million rows in three columns: lang, raw, clean.',
          'Dataset pasangan teks kotor dan bersih untuk melatih model text-cleaning dalam bahasa Indonesia, Inggris, dan Mandarin. Lebih dari satu juta baris dengan tiga kolom: lang, raw, clean.'
        ),
        detail: t(
          'Each row pairs a raw sentence with its cleaned target, so a seq2seq model can learn the transformation. Ships as Parquet shards under the data folder.',
          'Tiap baris memasangkan teks mentah dengan target bersihnya, sehingga model seq2seq bisa mempelajari transformasinya. Tersimpan sebagai shard Parquet di folder data.'
        ),
        tags: ['Parquet', 'Text cleaning', 'ID / EN / ZH'],
        action: 'open',
        externalUrl: 'https://huggingface.co/datasets/DranxX/corpus-cleaning-v1',
        sourceUrl: 'https://huggingface.co/datasets/DranxX/corpus-cleaning-v1',
        sourceBrand: 'huggingface',
        icon: `${assetBase}/brands/huggingface.svg`,
        fileName: 'corpus-cleaning-v1.parquet',
        published: true,
        latestVersionId: 'current',
        versions: [{
          id: 'current',
          version: 'v1',
          channel: 'stable',
          releasedAt: '2026-09-26',
          note: t('Initial public release on Hugging Face.', 'Rilis publik pertama di Hugging Face.'),
          published: true
        }]
      },
      {
        id: 'corpus-indonesian-20m',
        name: 'Corpus-Indonesian-20M',
        category: 'ai',
        categoryLabel: t('Hugging Face dataset', 'Dataset Hugging Face'),
        description: t(
          'An Indonesian-only pretraining corpus: 4.1 billion tokens and 21.9 million rows in a single text column, language-filtered and exact-deduplicated.',
          'Korpus pretraining khusus bahasa Indonesia: 4,1 miliar token dan 21,9 juta baris dalam satu kolom teks, sudah difilter bahasanya dan dideduplikasi.'
        ),
        detail: t(
          'Merged from three sources and cleaned for pretraining runs. Ships as seven Parquet shards, with the token count measured using the Qwen3 BPE tokenizer.',
          'Digabung dari tiga sumber dan dibersihkan untuk kebutuhan pretraining. Tersimpan sebagai tujuh shard Parquet, dengan jumlah token diukur memakai tokenizer Qwen3 BPE.'
        ),
        tags: ['Parquet', 'Pretraining', 'Indonesian'],
        action: 'open',
        externalUrl: 'https://huggingface.co/datasets/DranxX/Corpus-Indonesian-20M',
        sourceUrl: 'https://huggingface.co/datasets/DranxX/Corpus-Indonesian-20M',
        sourceBrand: 'huggingface',
        icon: `${assetBase}/brands/huggingface.svg`,
        fileName: 'corpus-indonesian-20m.parquet',
        published: true,
        latestVersionId: 'current',
        versions: [{
          id: 'current',
          version: 'v1',
          channel: 'stable',
          releasedAt: '2026-10-26',
          note: t('Initial public release on Hugging Face.', 'Rilis publik pertama di Hugging Face.'),
          published: true
        }]
      }
    ]
  });
})();
