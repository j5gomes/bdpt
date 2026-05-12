import { PrismaClient, SeriesStatus, AuthorRole } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // ── Genres ──────────────────────────────────────────────────────────────────
  const [aventura, humor, ficcaoCientifica, policial, espionagem, historico, thriller] =
    await Promise.all([
      db.genre.upsert({ where: { slug: 'aventura' }, update: {}, create: { name: 'Aventura', slug: 'aventura' } }),
      db.genre.upsert({ where: { slug: 'humor' }, update: {}, create: { name: 'Humor', slug: 'humor' } }),
      db.genre.upsert({ where: { slug: 'ficcao-cientifica' }, update: {}, create: { name: 'Ficção Científica', slug: 'ficcao-cientifica' } }),
      db.genre.upsert({ where: { slug: 'policial' }, update: {}, create: { name: 'Policial', slug: 'policial' } }),
      db.genre.upsert({ where: { slug: 'espionagem' }, update: {}, create: { name: 'Espionagem', slug: 'espionagem' } }),
      db.genre.upsert({ where: { slug: 'historico' }, update: {}, create: { name: 'Histórico', slug: 'historico' } }),
      db.genre.upsert({ where: { slug: 'thriller' }, update: {}, create: { name: 'Thriller', slug: 'thriller' } }),
    ])

  // ── Publishers ───────────────────────────────────────────────────────────────
  const [casterman, dargaud, lombard, dupuis] = await Promise.all([
    db.publisher.upsert({
      where: { slug: 'casterman' }, update: {},
      create: { name: 'Casterman', slug: 'casterman', country: 'BE', website: 'https://www.casterman.com' },
    }),
    db.publisher.upsert({
      where: { slug: 'dargaud' }, update: {},
      create: { name: 'Dargaud', slug: 'dargaud', country: 'FR', website: 'https://www.dargaud.com' },
    }),
    db.publisher.upsert({
      where: { slug: 'lombard' }, update: {},
      create: { name: 'Le Lombard', slug: 'lombard', country: 'BE', website: 'https://www.lelombard.com' },
    }),
    db.publisher.upsert({
      where: { slug: 'dupuis' }, update: {},
      create: { name: 'Dupuis', slug: 'dupuis', country: 'BE', website: 'https://www.dupuis.com' },
    }),
  ])

  // ── Authors ──────────────────────────────────────────────────────────────────
  const [herge, goscinny, uderzo, morris, jacobs, vanHamme, vance, francq, franquin] =
    await Promise.all([
      db.author.upsert({
        where: { slug: 'herge' }, update: {},
        create: { name: 'Hergé', slug: 'herge', country: 'BE', birthYear: 1907, deathYear: 1983, bio: 'Criador de Tintin, um dos maiores autores de banda desenhada do século XX.' },
      }),
      db.author.upsert({
        where: { slug: 'rene-goscinny' }, update: {},
        create: { name: 'René Goscinny', slug: 'rene-goscinny', country: 'FR', birthYear: 1926, deathYear: 1977, bio: 'Argumentista de Astérix e Lucky Luke, figura central da BD franco-belga.' },
      }),
      db.author.upsert({
        where: { slug: 'albert-uderzo' }, update: {},
        create: { name: 'Albert Uderzo', slug: 'albert-uderzo', country: 'FR', birthYear: 1927, deathYear: 2020, bio: 'Desenhador e co-criador de Astérix.' },
      }),
      db.author.upsert({
        where: { slug: 'morris' }, update: {},
        create: { name: 'Morris', slug: 'morris', country: 'BE', birthYear: 1923, deathYear: 2001, bio: 'Criador de Lucky Luke, o cowboy que atira mais rápido do que a sua própria sombra.' },
      }),
      db.author.upsert({
        where: { slug: 'edgar-p-jacobs' }, update: {},
        create: { name: 'Edgar P. Jacobs', slug: 'edgar-p-jacobs', country: 'BE', birthYear: 1904, deathYear: 1987, bio: 'Criador de Blake e Mortimer, mestre do suspense científico na BD.' },
      }),
      db.author.upsert({
        where: { slug: 'jean-van-hamme' }, update: {},
        create: { name: 'Jean Van Hamme', slug: 'jean-van-hamme', country: 'BE', birthYear: 1939, bio: 'Argumentista prolífico, criador de XIII, Largo Winch e Thorgal.' },
      }),
      db.author.upsert({
        where: { slug: 'william-vance' }, update: {},
        create: { name: 'William Vance', slug: 'william-vance', country: 'BE', birthYear: 1935, deathYear: 2018, bio: 'Desenhador de XIII, conhecido pelo seu estilo realista e expressivo.' },
      }),
      db.author.upsert({
        where: { slug: 'philippe-francq' }, update: {},
        create: { name: 'Philippe Francq', slug: 'philippe-francq', country: 'BE', birthYear: 1960, bio: 'Desenhador de Largo Winch, autor do realismo dinâmico.' },
      }),
      db.author.upsert({
        where: { slug: 'andre-franquin' }, update: {},
        create: { name: 'André Franquin', slug: 'andre-franquin', country: 'BE', birthYear: 1924, deathYear: 1997, bio: 'Criador de Gaston Lagaffe e continuador de Spirou, um dos maiores humoristas da BD.' },
      }),
    ])

  // ── Series ───────────────────────────────────────────────────────────────────
  const tintin = await db.series.upsert({
    where: { slug: 'tintin' }, update: {},
    create: {
      title: 'As Aventuras de Tintin',
      slug: 'tintin',
      description: 'As aventuras do jovem repórter Tintin e do seu fiel companheiro Milu pelo mundo fora.',
      status: SeriesStatus.COMPLETED,
      publisherId: casterman.id,
    },
  })

  const asterix = await db.series.upsert({
    where: { slug: 'asterix' }, update: {},
    create: {
      title: 'Astérix',
      slug: 'asterix',
      description: 'As aventuras de um irredutor gaulês e da sua aldeia que resiste à ocupação romana.',
      status: SeriesStatus.ONGOING,
      publisherId: dargaud.id,
    },
  })

  const luckyLuke = await db.series.upsert({
    where: { slug: 'lucky-luke' }, update: {},
    create: {
      title: 'Lucky Luke',
      slug: 'lucky-luke',
      description: 'O cowboy solitário que atira mais rápido do que a sua própria sombra.',
      status: SeriesStatus.ONGOING,
      publisherId: dargaud.id,
    },
  })

  const blakeMortimer = await db.series.upsert({
    where: { slug: 'blake-mortimer' }, update: {},
    create: {
      title: 'Blake e Mortimer',
      slug: 'blake-mortimer',
      description: 'O capitão Francis Blake e o professor Philip Mortimer enfrentam ameaças ao mundo livre.',
      status: SeriesStatus.ONGOING,
      publisherId: lombard.id,
    },
  })

  const xiii = await db.series.upsert({
    where: { slug: 'xiii' }, update: {},
    create: {
      title: 'XIII',
      slug: 'xiii',
      description: 'Um homem sem memória descobre uma conspiração que vai ao topo do governo americano.',
      status: SeriesStatus.COMPLETED,
      publisherId: dargaud.id,
    },
  })

  const largoWinch = await db.series.upsert({
    where: { slug: 'largo-winch' }, update: {},
    create: {
      title: 'Largo Winch',
      slug: 'largo-winch',
      description: 'O herdeiro bilionário do Grupo W navega entre negócios, aventura e perigo.',
      status: SeriesStatus.ONGOING,
      publisherId: dupuis.id,
    },
  })

  // ── Series ↔ Genres ──────────────────────────────────────────────────────────
  const seriesGenres: { seriesId: string; genreId: string }[] = [
    { seriesId: tintin.id, genreId: aventura.id },
    { seriesId: tintin.id, genreId: policial.id },
    { seriesId: asterix.id, genreId: humor.id },
    { seriesId: asterix.id, genreId: historico.id },
    { seriesId: luckyLuke.id, genreId: humor.id },
    { seriesId: luckyLuke.id, genreId: historico.id },
    { seriesId: blakeMortimer.id, genreId: aventura.id },
    { seriesId: blakeMortimer.id, genreId: ficcaoCientifica.id },
    { seriesId: blakeMortimer.id, genreId: policial.id },
    { seriesId: xiii.id, genreId: espionagem.id },
    { seriesId: xiii.id, genreId: thriller.id },
    { seriesId: largoWinch.id, genreId: aventura.id },
    { seriesId: largoWinch.id, genreId: espionagem.id },
  ]

  await Promise.all(
    seriesGenres.map(({ seriesId, genreId }) =>
      db.seriesGenre.upsert({
        where: { seriesId_genreId: { seriesId, genreId } },
        update: {},
        create: { seriesId, genreId },
      })
    )
  )

  // ── Albums ───────────────────────────────────────────────────────────────────
  const tintinAlbums = await Promise.all([
    db.album.upsert({
      where: { slug: 'tintin-no-pais-dos-sovietes' }, update: {},
      create: { title: 'Tintin no País dos Sovietes', slug: 'tintin-no-pais-dos-sovietes', volume: 1, seriesId: tintin.id, publishedAt: new Date('1930-01-01'), pageCount: 141, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'o-lotus-azul' }, update: {},
      create: { title: 'O Lótus Azul', slug: 'o-lotus-azul', volume: 5, seriesId: tintin.id, publishedAt: new Date('1936-01-01'), pageCount: 62, language: 'pt', synopsis: 'Tintin viaja até à China para descobrir a origem do ópio que tem destruído vidas inocentes.' },
    }),
    db.album.upsert({
      where: { slug: 'a-estrela-misteriosa' }, update: {},
      create: { title: 'A Estrela Misteriosa', slug: 'a-estrela-misteriosa', volume: 10, seriesId: tintin.id, publishedAt: new Date('1942-01-01'), pageCount: 62, language: 'pt', synopsis: 'Uma expedição ao Ártico para investigar um meteorito com propriedades extraordinárias.' },
    }),
    db.album.upsert({
      where: { slug: 'destino-luna' }, update: {},
      create: { title: 'Destino Luna', slug: 'destino-luna', volume: 16, seriesId: tintin.id, publishedAt: new Date('1953-01-01'), pageCount: 62, language: 'pt', synopsis: 'Tintin e os seus amigos preparam-se para a primeira viagem à Lua.' },
    }),
    db.album.upsert({
      where: { slug: 'os-joias-da-rainha-ottokar' }, update: {},
      create: { title: 'O Ceptro de Ottokar', slug: 'os-joias-da-rainha-ottokar', volume: 8, seriesId: tintin.id, publishedAt: new Date('1939-01-01'), pageCount: 62, language: 'pt' },
    }),
  ])

  const asterixAlbums = await Promise.all([
    db.album.upsert({
      where: { slug: 'asterix-o-gaulês' }, update: {},
      create: { title: 'Astérix o Gaulês', slug: 'asterix-o-gaulês', volume: 1, seriesId: asterix.id, publishedAt: new Date('1961-01-01'), pageCount: 48, language: 'pt', synopsis: 'A aldeia gaulesa resiste à invasão romana graças à poção mágica do druida Panoramix.' },
    }),
    db.album.upsert({
      where: { slug: 'a-foice-de-ouro' }, update: {},
      create: { title: 'A Foice de Ouro', slug: 'a-foice-de-ouro', volume: 2, seriesId: asterix.id, publishedAt: new Date('1962-01-01'), pageCount: 48, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'asterix-e-os-godos' }, update: {},
      create: { title: 'Astérix e os Godos', slug: 'asterix-e-os-godos', volume: 3, seriesId: asterix.id, publishedAt: new Date('1963-01-01'), pageCount: 48, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'asterix-gladiador' }, update: {},
      create: { title: 'Astérix Gladiador', slug: 'asterix-gladiador', volume: 4, seriesId: asterix.id, publishedAt: new Date('1964-01-01'), pageCount: 48, language: 'pt' },
    }),
  ])

  const luckyLukeAlbums = await Promise.all([
    db.album.upsert({
      where: { slug: 'jesse-james' }, update: {},
      create: { title: 'Jesse James', slug: 'jesse-james', volume: 4, seriesId: luckyLuke.id, publishedAt: new Date('1956-01-01'), pageCount: 46, language: 'pt', synopsis: 'Lucky Luke enfrenta o lendário fora-da-lei Jesse James.' },
    }),
    db.album.upsert({
      where: { slug: 'lucky-luke-billy-the-kid' }, update: {},
      create: { title: 'Billy the Kid', slug: 'lucky-luke-billy-the-kid', volume: 6, seriesId: luckyLuke.id, publishedAt: new Date('1962-01-01'), pageCount: 46, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'lucky-luke-dalton-city' }, update: {},
      create: { title: 'Dalton City', slug: 'lucky-luke-dalton-city', volume: 19, seriesId: luckyLuke.id, publishedAt: new Date('1969-01-01'), pageCount: 46, language: 'pt' },
    }),
  ])

  const blakeMortimerAlbums = await Promise.all([
    db.album.upsert({
      where: { slug: 'o-segredo-do-espadao-1' }, update: {},
      create: { title: 'O Segredo do Espadão — Parte 1', slug: 'o-segredo-do-espadao-1', volume: 1, seriesId: blakeMortimer.id, publishedAt: new Date('1950-01-01'), pageCount: 64, language: 'pt', synopsis: 'Uma arma de destruição massiva ameaça a paz mundial.' },
    }),
    db.album.upsert({
      where: { slug: 'o-segredo-do-espadao-2' }, update: {},
      create: { title: 'O Segredo do Espadão — Parte 2', slug: 'o-segredo-do-espadao-2', volume: 2, seriesId: blakeMortimer.id, publishedAt: new Date('1953-01-01'), pageCount: 64, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'o-misterio-do-grande-piramide-1' }, update: {},
      create: { title: 'O Mistério da Grande Pirâmide — Parte 1', slug: 'o-misterio-do-grande-piramide-1', volume: 3, seriesId: blakeMortimer.id, publishedAt: new Date('1954-01-01'), pageCount: 64, language: 'pt' },
    }),
  ])

  const xiiiAlbums = await Promise.all([
    db.album.upsert({
      where: { slug: 'xiii-o-dia-do-sol-negro' }, update: {},
      create: { title: 'O Dia do Sol Negro', slug: 'xiii-o-dia-do-sol-negro', volume: 1, seriesId: xiii.id, publishedAt: new Date('1984-01-01'), pageCount: 48, language: 'pt', synopsis: 'Um homem acorda na praia sem memória, com o número XIII tatuado na clavícula.' },
    }),
    db.album.upsert({
      where: { slug: 'xiii-onde-a-aranha-dorme' }, update: {},
      create: { title: 'Onde a Aranha Dorme', slug: 'xiii-onde-a-aranha-dorme', volume: 2, seriesId: xiii.id, publishedAt: new Date('1985-01-01'), pageCount: 48, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'xiii-todos-os-lagrimos-do-inferno' }, update: {},
      create: { title: 'Todas as Lágrimas do Inferno', slug: 'xiii-todos-os-lagrimos-do-inferno', volume: 3, seriesId: xiii.id, publishedAt: new Date('1986-01-01'), pageCount: 48, language: 'pt' },
    }),
  ])

  const largoWinchAlbums = await Promise.all([
    db.album.upsert({
      where: { slug: 'largo-winch-o-herdeiro' }, update: {},
      create: { title: 'O Herdeiro', slug: 'largo-winch-o-herdeiro', volume: 1, seriesId: largoWinch.id, publishedAt: new Date('1990-01-01'), pageCount: 56, language: 'pt', synopsis: 'Largo Winch descobre que herdou um dos maiores impérios financeiros do mundo.' },
    }),
    db.album.upsert({
      where: { slug: 'largo-winch-grupo-w' }, update: {},
      create: { title: 'Grupo W', slug: 'largo-winch-grupo-w', volume: 2, seriesId: largoWinch.id, publishedAt: new Date('1992-01-01'), pageCount: 56, language: 'pt' },
    }),
    db.album.upsert({
      where: { slug: 'largo-winch-o-banco' }, update: {},
      create: { title: 'O Banco', slug: 'largo-winch-o-banco', volume: 3, seriesId: largoWinch.id, publishedAt: new Date('1994-01-01'), pageCount: 56, language: 'pt' },
    }),
  ])

  // ── Album ↔ Authors ──────────────────────────────────────────────────────────
  const albumAuthors: { albumId: string; authorId: string; role: AuthorRole }[] = [
    // Tintin — Hergé é escritor e artista
    ...tintinAlbums.flatMap((a) => [
      { albumId: a.id, authorId: herge.id, role: AuthorRole.WRITER },
      { albumId: a.id, authorId: herge.id, role: AuthorRole.ARTIST },
    ]),
    // Astérix — Goscinny escreve, Uderzo desenha (vols 1-4)
    ...asterixAlbums.flatMap((a) => [
      { albumId: a.id, authorId: goscinny.id, role: AuthorRole.WRITER },
      { albumId: a.id, authorId: uderzo.id, role: AuthorRole.ARTIST },
    ]),
    // Lucky Luke — Morris desenha; Goscinny escreve a partir de certo ponto
    { albumId: luckyLukeAlbums[0].id, authorId: morris.id, role: AuthorRole.ARTIST },
    { albumId: luckyLukeAlbums[0].id, authorId: goscinny.id, role: AuthorRole.WRITER },
    { albumId: luckyLukeAlbums[1].id, authorId: morris.id, role: AuthorRole.ARTIST },
    { albumId: luckyLukeAlbums[1].id, authorId: goscinny.id, role: AuthorRole.WRITER },
    { albumId: luckyLukeAlbums[2].id, authorId: morris.id, role: AuthorRole.ARTIST },
    { albumId: luckyLukeAlbums[2].id, authorId: goscinny.id, role: AuthorRole.WRITER },
    // Blake e Mortimer — Jacobs é escritor e artista
    ...blakeMortimerAlbums.flatMap((a) => [
      { albumId: a.id, authorId: jacobs.id, role: AuthorRole.WRITER },
      { albumId: a.id, authorId: jacobs.id, role: AuthorRole.ARTIST },
    ]),
    // XIII — Van Hamme escreve, Vance desenha
    ...xiiiAlbums.flatMap((a) => [
      { albumId: a.id, authorId: vanHamme.id, role: AuthorRole.WRITER },
      { albumId: a.id, authorId: vance.id, role: AuthorRole.ARTIST },
    ]),
    // Largo Winch — Van Hamme escreve, Francq desenha
    ...largoWinchAlbums.flatMap((a) => [
      { albumId: a.id, authorId: vanHamme.id, role: AuthorRole.WRITER },
      { albumId: a.id, authorId: francq.id, role: AuthorRole.ARTIST },
    ]),
  ]

  await Promise.all(
    albumAuthors.map(({ albumId, authorId, role }) =>
      db.albumAuthor.upsert({
        where: { albumId_authorId_role: { albumId, authorId, role } },
        update: {},
        create: { albumId, authorId, role },
      })
    )
  )

  console.log('Done.')
  console.log(`  ${await db.genre.count()} genres`)
  console.log(`  ${await db.publisher.count()} publishers`)
  console.log(`  ${await db.author.count()} authors`)
  console.log(`  ${await db.series.count()} series`)
  console.log(`  ${await db.album.count()} albums`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => db.$disconnect())
