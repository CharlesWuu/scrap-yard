(() => {
  'use strict';
  const ink = '#482c35';
  const colors = (fill, width, stroke) =>
    `fill="${fill}" stroke="${width ? stroke : 'none'}" stroke-width="${width}"`;
  const path = (d, fill, width = 0, stroke = ink) =>
    `<path d="${d}" ${colors(fill,width,stroke)}/>`;
  const line = (d, stroke, width = 3.5) => path(d, 'none', width, stroke);
  const oval = (x, y, rx, ry, color, width = 0, stroke = ink) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${colors(color,width,stroke)}/>`;
  const box = (x, y, w, h, r, color, width = 0, stroke = ink) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${colors(color,width,stroke)}/>`;
  const group = (transform, ...children) => `<g transform="${transform}">${children.join('')}</g>`;
  const shine = (x,y,size) => group(`translate(${x} ${y}) scale(${size})`,
    path('M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z','#fffde3'));
  const recycle = (x, y, scale, color, skew = 0) =>
    group(`translate(${x} ${y}) skewY(${skew}) scale(${scale})`,
      ...[0,120,240].map(a => group(`rotate(${a})`,
        path('M-10-6L-4-16Q0-21 4-16L9-8L13-10L10-1L0-3L4-5L0-12L-5-3Z',color))));
  const bottle = [
    path('M-5-21H5V-14Q5-11 11-6V20Q11 25 0 23Q-11 25-11 20V-6Q-5-11-5-14Z','#49cdfc',3.3),
    path('M5-11L9-6V19L2 21L4-8Z','#2581c8'),
    box(-6,-24,12,7,2,'#ff7169',3),
    box(-11,1,22,12,1,'#ffe7a6',2),
    line('M-5-6L-5-2M-5 4V9','#fff',3)
  ].join('');
  const coin = [
    oval(50,54,45,43,'#f58b1f',3.8),
    line('M17 76V83M28 82V90M40 86V95M53 85V95M65 83V93M77 80V87M87 70V78','#a54818',2.4),
    oval(50,46,45,42,'#ffcb23',3.8),
    path('M8 49Q9 7 53 7Q75 8 87 28Q68 18 47 24Q22 29 8 49Z','#fff686'),
    path('M25 76Q64 85 91 44Q90 77 55 85Q40 87 25 76Z','#ec8e1b'),
    oval(50,47,34,32,'#fff38b'),
    oval(50,45,33,30,'#ec8215',3,'#b9621e'),
    oval(50,50,30,25,'#ffaf19'),
    path('M46 24Q50 18 54 24L60 35L73 37Q79 39 75 44L66 52L67 65Q68 71 62 69L50 63L38 69Q32 71 33 65L35 52L25 43Q21 38 27 37L40 35Z','#ffec5c',3.3,'#a44d1b'),
    path('M50 24L50 47L29 39L42 37Z M67 43L56 48L63 62L63 51Z','#ffffca'),
    path('M50 47L61 64L50 59L38 65Z','#ffc31a'),
    shine(23,22,1.4),shine(82,60,.78)
  ].join('');
  const grab = [
    path('M14 73L49 39L62 52L26 87Z','#6a98b0',3.7),
    line('M22 72L49 45','#e4fffe',4.2),
    path('M47 48L42 22Q41 16 46 14L64 6Q70 4 72 9L73 16L55 24L60 43Z','#f29a21',3.6),
    path('M42 20L42 17L64 6Q70 4 72 9L73 16L52 26Z','#6491ad',3.5),
    line('M48 18L67 10','#d6f5ff',3.1),
    path('M55 40L77 43L86 27L93 31Q97 33 94 39L85 56Q84 59 79 58L52 54Z','#f49822',3.6),
    path('M75 46L85 27L93 30Q97 33 94 39L85 56Z','#6798ba',3.5),
    line('M81 45L87 33','#eefcfa',3),
    line('M48 27L51 39M64 46L73 48','#ffdf51',4),
    path('M43 45Q49 38 56 39Q65 40 64 50Q63 56 57 62L49 67L33 51Z','#ffb322',3.6),
    path('M40 51L48 44L55 43L42 54Z','#fff184'),
    oval(54,49,5.3,5.3,'#aed1e5',2.7),
    path('M7 78L25 59Q28 56 33 60L43 69Q46 73 42 77L23 95Q19 99 15 94L6 86Q2 82 7 78Z','#eb542d',3.7),
    path('M11 78L28 62L31 65L14 82Z','#ffa357'),
    line('M14 74L25 85M21 68L32 79',ink,3),
    path('M26 57L32 51Q34 49 37 52L49 64Q51 66 49 68L43 74Z','#ffca29',3),
    shine(26,23,1.07),shine(75,77,.86)
  ].join('');
  const magnet = group('rotate(-32 50 49)',
    path('M14 59V32Q14 10 43 5Q73 0 82 25L84 56L63 58L62 33Q60 23 49 24Q35 24 35 34L36 59Z','#c92537',3.8),
    path('M14 50V32Q14 10 43 5Q68 1 78 21L79 49H61V32Q58 20 46 20Q32 20 31 33V50Z','#ff5145'),
    path('M20 43V28Q25 9 48 9Q64 9 71 17Q51 10 35 18Q25 25 25 43Z','#ffb480'),
    path('M36 41V33Q36 23 49 24Q60 23 62 33V41H58L57 33Q54 27 47 27L41 30L41 40Z','#891c33'),
    path('M14 59V32Q14 10 43 5Q73 0 82 25L84 56L63 58L62 33Q60 23 49 24Q35 24 35 34L36 59Z','none',3.8),
    ...[13,61].map(x=>group(`translate(${x} 43)`,
      box(0,0,24,21,2,'#87bad1',3.5),
      path('M2 2H16L9 15H2Z','#e0faff'),
      path('M2 16H17L22 12V19H2Z','#527e9e'),
      line('M19 3V9','#d2efff',2.4))),
    line('M23 71L27 78L19 84M66 70L64 81L69 81',ink,4),
    line('M19 72L27 68M60 70L72 72',ink,3.8),
    path('M39 68L54 56L49 68L58 68L40 89L45 74L35 75Z','#ffdb42',2.6),
    shine(37,14,1.1)
  );
  const bag = [
    path('M28 36V24Q29 12 43 13Q56 13 57 30L48 32Q48 22 42 22Q36 23 36 34Z','#91534a',3.6),
    group('translate(69 30) rotate(21)',bottle),
    group('translate(27 36) rotate(-23) scale(.86)',bottle),
    path('M22 43L74 40L83 50L93 76L86 84L73 84L17 61Z','#bb6025',3.5),
    box(6,54,23,30,6,'#fd9524',3.6),
    box(73,56,21,28,5,'#db701e',3.5),
    line('M11 60H20M80 62H90','#ffcc63',3),
    path('M19 47Q19 33 35 32L60 30Q75 29 80 45L83 82Q84 93 72 94H28Q15 93 16 82Z','#f99926',3.8),
    path('M59 35Q70 42 70 57L73 89L77 88Q83 86 79 68L76 45L70 37Z','#d76a23'),
    path('M21 51Q20 38 36 36L55 35L40 43L29 65H20Z','#ffd557'),
    path('M18 47Q15 37 31 34L60 31Q74 31 76 39L68 50Q64 55 57 55L30 57Q23 57 18 47Z','#ffc837',3.3),
    line('M24 44Q26 39 35 39L52 37','#fff2a2',3.7),
    box(38,48,14,13,3,'#ab5333',2.6),
    box(40,50,10,6,2,'#fce8a9'),
    box(25,64,42,24,7,'#ee6430',3),
    line('M31 70H60','#ffe185',2.8),
    line('M55 70V76',ink,3),
    shine(83,23,.85)
  ].join('');
  const tire = [
    oval(0,0,10,12,'#363044',3.2),
    oval(1,-1,6.5,8,'#717193'),
    oval(1,0,5,6,'#b9d4db',2),
    oval(1,0,2,2.8,'#53485a')
  ].join('');
  const robot = [
    line('M57 29L71 10',ink,5.5),oval(72,10,6.3,6.3,'#fb5f39',3.3),oval(70,8,2.5,2,'#fff7ca'),
    group('translate(73 79) rotate(10)',tire),
    group('translate(33 82) rotate(8)',tire),
    path('M17 51L87 47L94 63Q97 74 85 80L52 86Q35 89 21 83L11 69Z','#206797',3.6),
    path('M12 65Q41 76 92 61L91 68Q68 85 15 74Z','#7ae5fa'),
    path('M13 62L14 46Q14 21 49 20Q85 19 88 44L90 62Q52 79 13 62Z','#20bece',3.8),
    path('M44 23Q73 23 81 37L41 35L19 46Q23 28 44 23Z','#91f5f1'),
    path('M78 34L83 42L86 59L70 66L68 49Z','#17899d'),
    path('M21 42Q39 35 63 40Q70 41 69 50L68 57Q67 65 49 65L28 64Q17 63 17 54Q16 45 21 42Z','#162f49',3.4),
    path('M20 51L22 46Q36 40 58 43Q34 45 28 55Z','#37618a'),
    line('M27 53Q31 44 35 53M48 53Q52 44 56 53M37 57Q41 61 46 57','#78fff1',2.9),
    box(76,43,17,18,6,'#ffbb33',3),
    line('M81 48H88','#fff19c',3),
    path('M23 70L40 71L37 82L52 86L51 95L5 90L6 81L20 80Z','#338aab',3.5),
    path('M8 82L36 83L48 88L9 86Z','#9bedef'),
    oval(62,72,3.4,3.4,'#ffdb3b',1.6),
    shine(37,29,.79)
  ].join('');
  const factory = [
    path('M19 56L20 20H35L37 49Z','#ff7a38',3.5),
    line('M22 29H33','#fff7d6',7),
    box(16,13,22,10,3,'#778bab',3.3),
    line('M20 17H29','#c6eeff',2.8),
    path('M42 19L91 15L83 39L49 43Z','#f29427',3.5),
    path('M71 22L89 19L81 35L63 39Z','#d86c2a'),
    path('M40 14L81 10L94 15L93 22L50 26L40 22Z','#ffca4b',3.4),
    line('M49 17L83 14','#fff294',3),
    path('M8 44L70 36L91 44L89 77L68 90L9 80Z','#237573',3.6),
    path('M8 44L66 50L68 90L10 82Z','#50bdaa',3.5),
    path('M8 44L28 34L88 40L66 51Z','#a3eee0',3.2),
    path('M78 55L90 50V77L77 82Z','#193e4c',3.5),
    path('M18 77L17 54L49 58L50 79Z','#285466',2.8),
    path('M21 61L44 64V69L21 67Z','#123743'),
    path('M21 72L47 74L35 91L5 88Z','#6d899d',3),
    line('M13 83L34 85M19 77L40 79','#cfe6e1',2.3),
    oval(57,60,4,4,'#ffda23',2),
    oval(58,73,4,4,'#fb6e34',2),
    oval(76,73,21,21,'#fcffcc',3.6),
    recycle(76,73,.98,'#27904d'),
    shine(62,19,.84)
  ].join('');
  const truck = [
    path('M21 48L78 22L95 33L95 61L42 87L14 76Z','#414253',3.8),
    group('translate(17 78) scale(.9)',tire),
    group('translate(80 65) rotate(8)',tire),
    path('M27 31L68 11L96 23L54 47Z','#689978',3.4),
    // Flattened boxes, bottles and a tyre poke out of the loaded bed.
    group('translate(67 22) rotate(42) scale(1.24)',tire),
    group('translate(48 25) rotate(-26) scale(.72)',bottle),
    path('M62 24L81 15L91 22L89 33L71 39L60 32Z','#d09b59',2.6),
    path('M62 24L82 16L90 21L71 30Z','#f6c570'),
    line('M72 21L80 26L79 31','#ffdf9a',3),
    group('translate(59 32) rotate(37) scale(.67)',bottle),
    path('M29 34L55 43L96 22L95 56L54 78L30 62Z','#196257',3.8),
    path('M55 46L93 26L93 49L55 70Z','#2e9779'),
    path('M56 46L94 27L92 35L55 54Z','#39bf83'),
    line('M58 70L92 52','#154e4d',3),
    line('M61 46V63M88 32V50','#196755',2.7),
    path('M27 31L54 40L94 20L97 24L96 28L55 49L27 39Z','#a4d45d',3.4),
    line('M57 43L92 25','#f2ffad',2),
    recycle(75,49,.7,'#fffde0',-27),
    path('M54 72L65 67L67 73L55 79Z','#e69a33',2.4),
    path('M47 42L58 47L57 75L35 88L5 75L6 60L13 42L32 34Z','#e48326',3.8),
    path('M11 45L37 55L34 88L5 75L5 60Z','#ffbf27',3.5),
    path('M10 47L27 36Q32 33 38 35L57 43Q61 45 58 49L38 60L10 50Z','#ffd952',3.4),
    line('M18 46L32 38L46 43','#fff6af',3),
    path('M12 50L36 59L32 72L6 62Z','#5daac2',3),
    path('M14 53L22 56L12 62L9 61Z M25 57L29 59L19 65L15 63Z','#c6faff'),
    path('M40 59L54 52L54 64L38 72Z','#4b96ad',2.8),
    path('M42 60L51 55L41 65Z','#b1f3fc'),
    line('M50 69L54 67','#61363b',2.4),
    path('M5 62L33 73L32 81L4 71Z','#ffb326',2.6),
    path('M4 71L34 82L33 89L4 78Z','#9ca7b3',2.8),
    line('M7 75L22 81','#e9ffff',1.7),
    line('M14 72L22 75',ink,3),
    oval(8,69,3.7,4.1,'#fff9af',2.2),
    oval(28,77,4.4,4.2,'#fff9af',2.2),
    group('translate(46 83) rotate(9)',tire),
    path('M33 60L39 61L38 68L33 67Z','#786465',2.4),
    shine(39,43,.69)
  ].join('');
  const order = group('rotate(8 50 50)',
    box(15,12,70,83,8,'#ac572b',3.7),
    box(16,10,68,81,8,'#f9a332',3.4),
    box(22,17,56,68,4,'#ffefbf',3),
    path('M25 20H75V57L53 82H25Z','#fffce5'),
    path('M35 13L40 12Q41 3 50 3Q59 3 60 12L66 13L67 24H33Z','#64889f',3.4),
    oval(50,12,3.8,3.8,'#d4f4fb',2.4),
    line('M38 19H60','#b8dbe5',2.4),
    ...[34,51,68].map(y=>group(`translate(0 ${y})`,
      line('M30 4L34 9L42 0','#289957',4.4),
      line('M49 5H68','#9a6c4a',4.4)))
  );
  const icons = { coin, grab, magnet, bag, robot, factory, truck, order };
  window.shopArt = key => Object.prototype.hasOwnProperty.call(icons,key) ?
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + '</svg>' : '';
})();
