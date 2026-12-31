(() => {
  'use strict';

  const ink = '#37263e';
  const light = '#fffde9';
  const rim = 3.5;
  const dark = '#393850';
  const edge = '#64738c';
  const path = (color, d, width = 0, stroke = ink) =>
    '<path fill="' + color + '" d="' + d + '" stroke="' + (width ? stroke : 'none') + '" stroke-width="' + width + '"/>';
  const line = (d, width = 2.6, color = ink) => path('none', d, width, color);
  const ellipse = (x, y, rx, ry, color, width = 0, stroke = ink) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + color +
    '" stroke="' + (width ? stroke : 'none') + '" stroke-width="' + width + '"/>';
  const turn = (angle, ...parts) => '<g transform="rotate(' + angle + ' 50 50)">' + parts.join('') + '</g>';

  const bottle = '<g transform="translate(4 1) scale(.96)">' + turn(43,
    path('#83e2ff', 'M38 6H62V18C62 25 75 23 75 36V42L72 46V67L76 72L74 81L76 87Q75 100 65 101L59 100Q51 106 42 101Q26 105 24 92L26 82L23 76L28 67V46L25 41C23 25 38 26 38 18Z', rim),
    path('#4798df', 'M40 12H60V20L63 24H39ZM60 25Q75 30 73 40L69 48L70 68L74 73L71 82L74 88Q73 98 65 99L60 97Q52 104 43 98Q29 103 26 90Q32 94 38 90Q46 96 56 90Q64 94 66 86L61 81L65 74Z'),
    path('#ccfaff', 'M40 22Q43 28 56 27Q39 27 36 43L27 40Q25 31 40 22M30 69H50L39 81H27Z'),
    line('M27 40Q49 47 73 41M27 80Q48 86 73 80M27 72Q50 77 73 71', 2.5, '#375385'),
    path('#ff4b47', 'M27 41Q51 48 73 41V68Q50 75 27 68Z', 3),
    path('#bf2845', 'M63 45L71 43V67Q65 70 60 69Z'),
    path('#fff6d7', 'M29 60C49 63 48 49 71 50V54Q60 53 53 60Q43 68 29 65Z'),
    path('#1475d7', 'M35 0Q35-4 50-4Q65-4 65 0V12Q51 17 35 12Z', rim),
    ellipse(50, 0, 13, 3, '#66caff'),
    line('M37 4Q48 8 64 4M38 19Q50 22 62 19', 2),
    line('M41 7V10M46 8V11M34 34L38 30M34 48V54M33 87L34 92', 3.7, '#fff'),
    line('M59 95L60 98M43 94L43 99', 2.4)
  ) + '</g>';

  const can = '<g transform="translate(2 1.5) scale(.965)">' + turn(-19,
    path('#bbd2de', 'M16 15H84L79 80L77 90Q75 97 51 97Q24 97 22 90L20 79Z', rim),
    path('#72849e', 'M24 86L69 85L78 79L75 90Q68 97 37 94Q56 93 61 90Q37 93 24 86'),
    path('#fd4344', 'M19 17L79 18L84 29V68L81 73L83 78L77 85Q50 97 22 85L16 77L19 69L16 58V30Z', rim),
    path('#cb1d42', 'M61 22H80L82 30V67L78 74L81 78L75 84Q57 92 35 87Q63 84 66 58Q68 37 61 22'),
    path('#ff7662', 'M23 20Q39 29 50 28L24 50L18 49V31Z'),
    path('#ffab49', 'M18 56L39 40L34 51L19 65ZM66 64L82 48V55L62 75Z'),
    path('#ffe346', 'M53 31L30 59L45 61L38 82L71 49L55 47L66 31Z', 3),
    line('M43 51L56 35H59', 3, light),
    ellipse(50, 16, 32, 12, '#dceaf0', rim),
    ellipse(50, 16, 25, 8, '#a6b8cb', 2, '#586075'),
    ellipse(58, 16, 10, 5, dark),
    ellipse(44, 15, 10, 5, '#f7fffc', 2.3),
    ellipse(42, 15, 4, 2, edge),
    line('M26 29V41M26 47V48M26 87L36 90', 3.5, light),
    line('M80 73L73 76M20 69L26 74', 2.8)
  ) + '</g>';

  const box = [
    path('#db8439', 'M5 26L57 7L94 25L93 72L40 94L7 75Z', rim),
    path('#a95023', 'M7 29L39 46V91L9 74Z'),
    path('#fdb24f', 'M42 45L92 27V63L42 85Z'),
    path('#ffd780', 'M5 26L57 7L94 25L40 46Z', rim),
    line('M23 36L75 16M40 46V93', 3.2),
    path('#ffe7a0', 'M25 18L38 14L75 32L74 51L70 50L67 54L61 53L61 38Z', 2.4),
    path('#ffd072', 'M62 39L74 34L73 49L70 48L67 52L62 52Z'),
    line('M28 20L35 17M44 36L53 33M46 48L56 44M80 36L89 32', 3.2, '#fff3ba'),
    path('#ce722f', 'M10 36L34 49V81L10 69Z'),
    path('#943f25', 'M36 90L24 84L32 82L28 80L33 77L31 72L37 68Z'),
    line('M8 61L15 62L19 58L23 66M92 57L87 62L86 67L79 68M40 86L45 81L43 76L49 71', 2.8, '#693629'),
    path('#fff1cc', 'M12 41L25 49V59L12 52Z', 1.7, '#763c27'),
    path('#fcebb9', 'M58 67L75 60L74 72L57 79Z', 1.8, '#81391c'),
    line('M62 69L69 66M62 73L67 71', 1.9, '#d78349')
  ].join('');

  const tire = turn(-19,
    path(dark, 'M5 40Q7 11 50 10Q93 10 95 40V62C95 79 74 93 50 93C24 93 5 79 5 62Z', rim),
    path('#212337', 'M61 64L92 39V62Q89 82 61 89Z'),
    path('#505169', 'M8 46L35 69V88Q11 82 7 64Z'),
    line('M9 50L7 64M15 56L12 69L16 79M23 62L19 77L22 84M32 67L28 79L30 89M41 70L38 82L40 91M52 71L49 83L51 92M62 70L60 80L63 91M74 65L71 78L74 87M85 56L80 72L83 82M93 49L89 66L91 72', 3.2, '#18172c'),
    line('M14 61L13 66M22 65L21 69M31 70L30 74M40 73L39 77M51 74L50 78M62 73L61 77', 2.5, edge),
    ellipse(50, 40, 45, 31, '#60647a', rim),
    path('#4a475f', 'M6 39Q16 61 52 59Q82 58 93 38Q91 66 51 69Q11 68 6 39'),
    ellipse(50, 40, 34, 23, 'none', 2.4, '#3d384f'),
    ellipse(50, 40, 24, 16, '#1c1a2a', rim),
    path('#44415b', 'M31 46Q49 30 69 46Q51 62 31 46'),
    line('M17 29Q27 16 48 15M56 15L61 16M32 53Q46 62 61 56', 3, '#a7bcd0'),
    line('M10 45L15 44M10 34L15 35M18 22L23 26M31 13L34 19M47 11L47 16M65 12L62 18M83 20L77 25M92 32L84 33M93 43L84 42M85 54L79 51M74 63L70 59M57 68L56 63M40 68L41 63M24 63L28 58M12 53L19 50', 2.7, '#29263f')
  );
  const tv = [
    path(dark, 'M13 74L84 69V85L74 91H62L55 84L30 90V95H19Z', rim),
    path('#e7772b', 'M5 38Q4 32 13 30L33 24L88 28Q96 28 96 36L95 76Q95 82 89 84L69 92L12 88Q5 87 5 79Z', rim),
    path('#ffcb65', 'M9 34L35 25L90 30L69 37Z'),
    path('#aa4b2e', 'M72 39L94 31V74L72 84Z'),
    path('#ff9234', 'M12 32L65 36Q73 37 73 44V85Q73 93 65 93L13 89Q5 88 5 81V40Q5 32 12 32Z', rim),
    line('M91 44L79 49M91 49L79 54M91 54L79 59M91 59L79 64', 2.8),
    path('#ffdf86', 'M11 46Q11 39 19 39L45 41Q54 42 54 50V76Q54 87 46 86L19 84Q11 83 11 75Z', 2.7),
    path('#5599ad', 'M15 50Q16 43 21 44L44 46Q50 47 50 54V72Q50 82 44 81L22 79Q15 78 15 73Z', 3),
    path('#255374', 'M17 68L48 53V73Q48 80 43 79L21 77Q17 77 17 68'),
    path('#bdeffc', 'M17 50L20 46L31 47L17 62ZM17 65L35 47L40 48L17 71Z'),
    line('M48 58L37 65L41 72L32 78M37 65L29 62', 2.3),
    ellipse(63, 50, 5, 5, '#fff7c5', 2.6),
    ellipse(63, 64, 5, 5, '#ff5a47', 2.6),
    line('M60 76L66 77M60 81L66 82M63 50L65 48', 2.5),
    line('M11 37L28 38M34 38L37 39M80 37L87 34', 3, '#fff5ba'),
    line('M48 28L27 8M49 27L70 4', 3.5),
    ellipse(26, 8, 3.5, 3.5, '#e06935', 2.5),
    ellipse(70, 6, 3.5, 3.5, '#e06935', 2.5),
    path(dark, 'M38 29Q45 16 58 27L57 31Z', 2.8)
  ].join('');

  const fridge = [
    path(dark, 'M19 81H80V88L73 92H67V96H54V91H33V94H20Z', rim),
    path('#28a69a', 'M13 16Q13 10 20 9L42 4L84 9Q90 10 90 16V77Q90 82 85 84L66 92L18 87Z', rim),
    path('#a1f2d3', 'M16 13L42 6L86 11L66 19Z'),
    path('#287b7f', 'M71 33L88 25V77Q88 82 71 87Z'),
    path('#6ee2c2', 'M13 17Q13 11 19 12L62 17Q70 18 70 25V87Q70 94 64 93L20 88Q13 87 13 82Z', rim),
    path('#39b7a7', 'M15 67L68 35V87Q67 91 63 91L20 86Q15 86 15 82Z'),
    line('M43 16V89M70 26V82', rim),
    line('M19 39V21Q19 17 24 18L38 20M49 21L62 23M19 46V50', 3.5, '#d7ffef'),
    line('M16 82L67 88M72 81L87 75', 3),
    path('#e2e9d8', 'M33 38L38 39V63L32 62Z M48 40L54 41V65L48 64Z', 2.8),
    line('M74 74L84 70M74 69L84 65M74 64L84 60', 2.5),
    path('#ae683f', 'M15 68L21 72L20 77L27 81L21 81L15 80ZM59 84L57 79L61 76L65 77L68 73V85Z', 1.8),
    path('#c48e5d', 'M45 31L57 24L62 31L50 39Z', 2.3),
    path('#ec7541', 'M73 35L79 30L83 37L88 33V43L80 46L78 40Z', 2.3),
    line('M25 75L30 69M26 78L29 75', 2.4, '#147273')
  ].join('');

  const wheel = (x, y, size) =>
    ellipse(x, y, size, size * 1.18, dark, rim) +
    ellipse(x + 1, y + .5, size * .54, size * .71, '#b8c6d2', 2.6) +
    ellipse(x + 1, y + 1, size * .25, size * .32, edge);

  const car = [
    ellipse(22, 78, 12, 11, dark, rim),
    wheel(79, 64, 11), wheel(50, 80, 12),
    path('#dd3744', 'M5 62Q6 53 15 48L24 44L36 24Q40 17 48 16L63 13Q72 11 78 17L90 32L95 34L97 56Q97 61 90 63Q91 48 81 50Q69 52 68 69L61 76Q56 59 44 69Q39 75 39 83L9 79Q4 77 4 72Z', rim),
    path('#ff7a50', 'M7 58L17 49L26 45L54 49L39 60ZM38 24Q43 17 65 14Q74 13 77 20L63 25Z'),
    path('#6fbdcd', 'M27 43L37 26L58 28L54 46Z', 3.3),
    path('#34698b', 'M30 42L56 31L53 44Z'),
    path('#d4f7ff', 'M30 41L38 28H44Z'),
    line('M48 28L44 36L50 39L45 44M44 36L38 37', 2.3),
    path('#35536e', 'M64 27L75 22L86 34L60 45Z', 3.2),
    path('#78b8ce', 'M65 28L71 25L62 41Z'),
    line('M72 24L74 38', 3.3),
    path('#ac273e', 'M59 58L94 41L95 56L92 58Q89 42 77 49L69 56L64 69Z'),
    path('#f7b040', 'M88 35L95 34V44L89 45Z', 2.4),
    path('#a73830', 'M55 54L64 48L63 55L68 55L64 63L58 59L54 64Z', 2),
    path('#ff5c46', 'M6 58L40 61L37 80L6 76Z'),
    line('M7 58L41 61L51 51M61 33L58 46M80 40L84 46M69 46L74 44', 2.7),
    path('#ffdf82', 'M5 61L14 62L15 70L5 68ZM29 64L40 64L37 72L28 71Z', 2.7),
    path(dark, 'M16 65L26 66L25 71L17 70Z', 2.3),
    path('#a5b0bc', 'M4 73L19 74L24 72L28 77L40 76L38 83L26 84L19 80L7 80Z', 3),
    line('M15 53L24 49M46 20L53 19M11 65L10 65M32 67L35 67', 2.7, light),
    path('#944432', 'M22 55L27 50L31 53L36 53L31 58Z', 1.6),
    line('M9 73L16 77M24 75L22 80', 2)
  ].join('');
  const plane = [
    path('#e67f33', 'M64 26L42 13Q40 9 49 8L72 13L90 24L95 38L88 43Z', rim),
    path('#fff2c6', 'M47 12L53 11L69 14L64 21Z'),
    path('#fff4db', 'M37 53L6 24Q2 20 8 15L17 12L58 34Z', rim),
    path('#ff8638', 'M8 18L17 14L28 20L17 31L7 22Z'),
    path('#a7b6c9', 'M20 34L32 23L35 25L23 36Z'),
    line('M14 29L25 18M26 40L31 34L36 35L39 30', 2.5),
    path('#fdf5df', 'M13 68Q13 52 40 37L70 19Q81 11 85 20Q87 28 72 43L49 70Q31 86 18 78Z', rim),
    path('#a1b0c5', 'M81 19Q82 27 64 38L36 58L23 76Q36 79 54 62L72 40Q84 26 81 19Z'),
    path('#fe8c2d', 'M69 24L78 6Q80 2 88 4L92 25L78 33Z', rim),
    path('#fff7d9', 'M75 16L77 12L88 11L89 15Z'),
    path('#f56b33', 'M21 52Q30 50 39 61L44 71Q26 86 16 74Q11 67 21 52Z', 2.8),
    path('#79ccd1', 'M30 46Q36 33 48 32Q59 32 60 44L43 60Q42 51 30 46Z', 3.2),
    path('#356585', 'M45 55L44 50L57 39L58 44Z'),
    line('M38 38L50 52M40 51L56 36', 2.6),
    line('M37 44L40 42M23 58L27 58', 2.8, '#fffcdf'),
    path('#fff4da', 'M44 59Q52 49 64 45L95 78Q99 83 91 89L82 91L47 69Z', rim),
    path('#9faec5', 'M47 62L79 82L83 89L48 68Z'),
    path('#ff8530', 'M71 77L85 70L94 79Q96 84 89 87L83 89L71 82Z'),
    line('M70 81L84 68M65 76L79 63', 2.8),
    path('#ad6044', 'M56 51L61 53L58 57L66 61L60 63L53 59Z', 2.2),
    line('M63 37L68 33M88 79L90 82', 2.8, light),
    path(edge, 'M19 64L8 49Q3 46 3 53L13 71L30 93Q37 99 36 90L24 73Z', 3.2),
    ellipse(18, 71, 8, 8, '#ffc241', 3.4),
    ellipse(16, 68, 3, 2, light)
  ].join('');

  const icons = { bottle, can, box, tire, tv, fridge, car, plane };
  window.salvageArt = key => Object.prototype.hasOwnProperty.call(icons, key)
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">' + icons[key] + '</svg>'
    : '';
})();
