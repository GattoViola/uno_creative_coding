(() => {
  'use strict';

  const COLORI = ['rosso', 'giallo', 'blu'];
  const NOMI_COLORI = { rosso: 'Pink', giallo: 'Yellow', blu: 'Blue' };
  const ISTANZE = [
    [300, 'Light'],
    [400, 'Regular'],
    [500, 'Medium'],
    [700, 'Bold'],
    [800, 'Black'],
    [900, 'XBlack'],
  ];
  const PESO_MIN = 300;
  const PESO_MAX = 900;
  const FINE_TONDO = 0.58;
  const INIZIO_CORSIVO = 0.62;
  const CARTE_IN_MANO = 7;
  const MASSIMO_MANO = 10;
  const MEDIAPIPE = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240';
  const COLLEGAMENTI_MANO = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
  const CARTE_NASTRO = [
    { carta: '2', colore: 'giallo' },
    { carta: '/', colore: 'rosso' },
    { carta: '2', colore: 'rosso' },
    { carta: '0', colore: 'blu' },
    { carta: '2', colore: 'blu' },
    { carta: '7', colore: 'giallo' },
    { carta: '3', colore: 'rosso' },
    { carta: '9', colore: 'blu' },
  ];
  const METRICHE = [
    [-963, 'Typo Ascender', 963],
    [-726, 'Cap Height', 726],
    [-516, 'x-Height', 516],
    [0, 'Baseline', 0],
    [237, 'Typo Descender', -237],
  ];
  const BLOCCHI = [["Basic Latin",[["!","exclam","Exclamation Mark"],["\"","quotedbl","Quotation Mark"],["#","numbersign","Number Sign"],["$","dollar","Dollar Sign"],["%","percent","Percent Sign"],["&","ampersand","Ampersand"],["'","quotesingle","Apostrophe"],["(","parenleft","Left Parenthesis"],[")","parenright","Right Parenthesis"],["*","asterisk","Asterisk"],["+","plus","Plus Sign"],[",","comma","Comma"],["-","hyphen","Hyphen-Minus"],[".","period","Full Stop"],["/","slash","Solidus"],["0","zero","Digit Zero"],["1","one","Digit One"],["2","two","Digit Two"],["3","three","Digit Three"],["4","four","Digit Four"],["5","five","Digit Five"],["6","six","Digit Six"],["7","seven","Digit Seven"],["8","eight","Digit Eight"],["9","nine","Digit Nine"],[":","colon","Colon"],[";","semicolon","Semicolon"],["<","less","Less-Than Sign"],["=","equal","Equals Sign"],[">","greater","Greater-Than Sign"],["?","question","Question Mark"],["@","at","Commercial At"],["A","A","Latin Capital Letter A"],["B","B","Latin Capital Letter B"],["C","C","Latin Capital Letter C"],["D","D","Latin Capital Letter D"],["E","E","Latin Capital Letter E"],["F","F","Latin Capital Letter F"],["G","G","Latin Capital Letter G"],["H","H","Latin Capital Letter H"],["I","I","Latin Capital Letter I"],["J","J","Latin Capital Letter J"],["K","K","Latin Capital Letter K"],["L","L","Latin Capital Letter L"],["M","M","Latin Capital Letter M"],["N","N","Latin Capital Letter N"],["O","O","Latin Capital Letter O"],["P","P","Latin Capital Letter P"],["Q","Q","Latin Capital Letter Q"],["R","R","Latin Capital Letter R"],["S","S","Latin Capital Letter S"],["T","T","Latin Capital Letter T"],["U","U","Latin Capital Letter U"],["V","V","Latin Capital Letter V"],["W","W","Latin Capital Letter W"],["X","X","Latin Capital Letter X"],["Y","Y","Latin Capital Letter Y"],["Z","Z","Latin Capital Letter Z"],["[","bracketleft","Left Square Bracket"],["\\","backslash","Reverse Solidus"],["]","bracketright","Right Square Bracket"],["^","asciicircum","Circumflex Accent"],["_","underscore","Low Line"],["`","grave","Grave Accent"],["a","a","Latin Small Letter A"],["b","b","Latin Small Letter B"],["c","c","Latin Small Letter C"],["d","d","Latin Small Letter D"],["e","e","Latin Small Letter E"],["f","f","Latin Small Letter F"],["g","g","Latin Small Letter G"],["h","h","Latin Small Letter H"],["i","i","Latin Small Letter I"],["j","j","Latin Small Letter J"],["k","k","Latin Small Letter K"],["l","l","Latin Small Letter L"],["m","m","Latin Small Letter M"],["n","n","Latin Small Letter N"],["o","o","Latin Small Letter O"],["p","p","Latin Small Letter P"],["q","q","Latin Small Letter Q"],["r","r","Latin Small Letter R"],["s","s","Latin Small Letter S"],["t","t","Latin Small Letter T"],["u","u","Latin Small Letter U"],["v","v","Latin Small Letter V"],["w","w","Latin Small Letter W"],["x","x","Latin Small Letter X"],["y","y","Latin Small Letter Y"],["z","z","Latin Small Letter Z"],["{","braceleft","Left Curly Bracket"],["|","bar","Vertical Line"],["}","braceright","Right Curly Bracket"],["~","asciitilde","Tilde"]]],["Latin-1 Supplement",[["¡","exclamdown","Inverted Exclamation Mark"],["¢","cent","Cent Sign"],["£","sterling","Pound Sign"],["¤","currency","Currency Sign"],["¥","yen","Yen Sign"],["¦","brokenbar","Broken Bar"],["§","section","Section Sign"],["¨","dieresis","Diaeresis"],["©","copyright","Copyright Sign"],["ª","ordfeminine","Feminine Ordinal Indicator"],["«","guillemotleft","Left-Pointing Double Angle Quotation Mark"],["¬","logicalnot","Not Sign"],["®","registered","Registered Sign"],["¯","macron","Macron"],["°","degree","Degree Sign"],["±","plusminus","Plus-Minus Sign"],["²","twosuperior","Superscript Two"],["³","threesuperior","Superscript Three"],["´","acute","Acute Accent"],["µ","mu","Micro Sign"],["¶","paragraph","Pilcrow Sign"],["·","periodcentered","Middle Dot"],["¸","cedilla","Cedilla"],["¹","onesuperior","Superscript One"],["º","ordmasculine","Masculine Ordinal Indicator"],["»","guillemotright","Right-Pointing Double Angle Quotation Mark"],["¼","onequarter","Vulgar Fraction One Quarter"],["½","onehalf","Vulgar Fraction One Half"],["¾","threequarters","Vulgar Fraction Three Quarters"],["¿","questiondown","Inverted Question Mark"],["À","Agrave","Latin Capital Letter A With Grave"],["Á","Aacute","Latin Capital Letter A With Acute"],["Â","Acircumflex","Latin Capital Letter A With Circumflex"],["Ã","Atilde","Latin Capital Letter A With Tilde"],["Ä","Adieresis","Latin Capital Letter A With Diaeresis"],["Å","Aring","Latin Capital Letter A With Ring Above"],["Æ","AE","Latin Capital Letter Ae"],["Ç","Ccedilla","Latin Capital Letter C With Cedilla"],["È","Egrave","Latin Capital Letter E With Grave"],["É","Eacute","Latin Capital Letter E With Acute"],["Ê","Ecircumflex","Latin Capital Letter E With Circumflex"],["Ë","Edieresis","Latin Capital Letter E With Diaeresis"],["Ì","Igrave","Latin Capital Letter I With Grave"],["Í","Iacute","Latin Capital Letter I With Acute"],["Î","Icircumflex","Latin Capital Letter I With Circumflex"],["Ï","Idieresis","Latin Capital Letter I With Diaeresis"],["Ð","Eth","Latin Capital Letter Eth"],["Ñ","Ntilde","Latin Capital Letter N With Tilde"],["Ò","Ograve","Latin Capital Letter O With Grave"],["Ó","Oacute","Latin Capital Letter O With Acute"],["Ô","Ocircumflex","Latin Capital Letter O With Circumflex"],["Õ","Otilde","Latin Capital Letter O With Tilde"],["Ö","Odieresis","Latin Capital Letter O With Diaeresis"],["×","multiply","Multiplication Sign"],["Ø","Oslash","Latin Capital Letter O With Stroke"],["Ù","Ugrave","Latin Capital Letter U With Grave"],["Ú","Uacute","Latin Capital Letter U With Acute"],["Û","Ucircumflex","Latin Capital Letter U With Circumflex"],["Ü","Udieresis","Latin Capital Letter U With Diaeresis"],["Ý","Yacute","Latin Capital Letter Y With Acute"],["Þ","Thorn","Latin Capital Letter Thorn"],["ß","germandbls","Latin Small Letter Sharp S"],["à","agrave","Latin Small Letter A With Grave"],["á","aacute","Latin Small Letter A With Acute"],["â","acircumflex","Latin Small Letter A With Circumflex"],["ã","atilde","Latin Small Letter A With Tilde"],["ä","adieresis","Latin Small Letter A With Diaeresis"],["å","aring","Latin Small Letter A With Ring Above"],["æ","ae","Latin Small Letter Ae"],["ç","ccedilla","Latin Small Letter C With Cedilla"],["è","egrave","Latin Small Letter E With Grave"],["é","eacute","Latin Small Letter E With Acute"],["ê","ecircumflex","Latin Small Letter E With Circumflex"],["ë","edieresis","Latin Small Letter E With Diaeresis"],["ì","igrave","Latin Small Letter I With Grave"],["í","iacute","Latin Small Letter I With Acute"],["î","icircumflex","Latin Small Letter I With Circumflex"],["ï","idieresis","Latin Small Letter I With Diaeresis"],["ð","eth","Latin Small Letter Eth"],["ñ","ntilde","Latin Small Letter N With Tilde"],["ò","ograve","Latin Small Letter O With Grave"],["ó","oacute","Latin Small Letter O With Acute"],["ô","ocircumflex","Latin Small Letter O With Circumflex"],["õ","otilde","Latin Small Letter O With Tilde"],["ö","odieresis","Latin Small Letter O With Diaeresis"],["÷","divide","Division Sign"],["ø","oslash","Latin Small Letter O With Stroke"],["ù","ugrave","Latin Small Letter U With Grave"],["ú","uacute","Latin Small Letter U With Acute"],["û","ucircumflex","Latin Small Letter U With Circumflex"],["ü","udieresis","Latin Small Letter U With Diaeresis"],["ý","yacute","Latin Small Letter Y With Acute"],["þ","thorn","Latin Small Letter Thorn"],["ÿ","ydieresis","Latin Small Letter Y With Diaeresis"]]],["Latin Extended-A",[["Ā","Amacron","Latin Capital Letter A With Macron"],["ā","amacron","Latin Small Letter A With Macron"],["Ă","Abreve","Latin Capital Letter A With Breve"],["ă","abreve","Latin Small Letter A With Breve"],["Ą","Aogonek","Latin Capital Letter A With Ogonek"],["ą","aogonek","Latin Small Letter A With Ogonek"],["Ć","Cacute","Latin Capital Letter C With Acute"],["ć","cacute","Latin Small Letter C With Acute"],["Ĉ","Ccircumflex","Latin Capital Letter C With Circumflex"],["ĉ","ccircumflex","Latin Small Letter C With Circumflex"],["Ċ","Cdotaccent","Latin Capital Letter C With Dot Above"],["ċ","cdotaccent","Latin Small Letter C With Dot Above"],["Č","Ccaron","Latin Capital Letter C With Caron"],["č","ccaron","Latin Small Letter C With Caron"],["Ď","Dcaron","Latin Capital Letter D With Caron"],["ď","dcaron","Latin Small Letter D With Caron"],["Đ","Dcroat","Latin Capital Letter D With Stroke"],["đ","dcroat","Latin Small Letter D With Stroke"],["Ē","Emacron","Latin Capital Letter E With Macron"],["ē","emacron","Latin Small Letter E With Macron"],["Ĕ","Ebreve","Latin Capital Letter E With Breve"],["ĕ","ebreve","Latin Small Letter E With Breve"],["Ė","Edotaccent","Latin Capital Letter E With Dot Above"],["ė","edotaccent","Latin Small Letter E With Dot Above"],["Ę","Eogonek","Latin Capital Letter E With Ogonek"],["ę","eogonek","Latin Small Letter E With Ogonek"],["Ě","Ecaron","Latin Capital Letter E With Caron"],["ě","ecaron","Latin Small Letter E With Caron"],["Ĝ","Gcircumflex","Latin Capital Letter G With Circumflex"],["ĝ","gcircumflex","Latin Small Letter G With Circumflex"],["Ğ","Gbreve","Latin Capital Letter G With Breve"],["ğ","gbreve","Latin Small Letter G With Breve"],["Ġ","Gdotaccent","Latin Capital Letter G With Dot Above"],["ġ","gdotaccent","Latin Small Letter G With Dot Above"],["Ģ","uni0122","Latin Capital Letter G With Cedilla"],["ģ","uni0123","Latin Small Letter G With Cedilla"],["Ĥ","Hcircumflex","Latin Capital Letter H With Circumflex"],["ĥ","hcircumflex","Latin Small Letter H With Circumflex"],["Ħ","Hbar","Latin Capital Letter H With Stroke"],["ħ","hbar","Latin Small Letter H With Stroke"],["Ĩ","Itilde","Latin Capital Letter I With Tilde"],["ĩ","itilde","Latin Small Letter I With Tilde"],["Ī","Imacron","Latin Capital Letter I With Macron"],["ī","imacron","Latin Small Letter I With Macron"],["Ĭ","Ibreve","Latin Capital Letter I With Breve"],["ĭ","ibreve","Latin Small Letter I With Breve"],["Į","Iogonek","Latin Capital Letter I With Ogonek"],["į","iogonek","Latin Small Letter I With Ogonek"],["İ","Idotaccent","Latin Capital Letter I With Dot Above"],["ı","dotlessi","Latin Small Letter Dotless I"],["Ĳ","IJ","Latin Capital Ligature Ij"],["ĳ","ij","Latin Small Ligature Ij"],["Ĵ","Jcircumflex","Latin Capital Letter J With Circumflex"],["ĵ","jcircumflex","Latin Small Letter J With Circumflex"],["Ķ","uni0136","Latin Capital Letter K With Cedilla"],["ķ","uni0137","Latin Small Letter K With Cedilla"],["ĸ","kgreenlandic","Latin Small Letter Kra"],["Ĺ","Lacute","Latin Capital Letter L With Acute"],["ĺ","lacute","Latin Small Letter L With Acute"],["Ļ","uni013B","Latin Capital Letter L With Cedilla"],["ļ","uni013C","Latin Small Letter L With Cedilla"],["Ľ","Lcaron","Latin Capital Letter L With Caron"],["ľ","lcaron","Latin Small Letter L With Caron"],["Ŀ","Ldot","Latin Capital Letter L With Middle Dot"],["ŀ","ldot","Latin Small Letter L With Middle Dot"],["Ł","Lslash","Latin Capital Letter L With Stroke"],["ł","lslash","Latin Small Letter L With Stroke"],["Ń","Nacute","Latin Capital Letter N With Acute"],["ń","nacute","Latin Small Letter N With Acute"],["Ņ","uni0145","Latin Capital Letter N With Cedilla"],["ņ","uni0146","Latin Small Letter N With Cedilla"],["Ň","Ncaron","Latin Capital Letter N With Caron"],["ň","ncaron","Latin Small Letter N With Caron"],["ŉ","napostrophe","Latin Small Letter N Preceded By Apostrophe"],["Ŋ","Eng","Latin Capital Letter Eng"],["ŋ","eng","Latin Small Letter Eng"],["Ō","Omacron","Latin Capital Letter O With Macron"],["ō","omacron","Latin Small Letter O With Macron"],["Ŏ","Obreve","Latin Capital Letter O With Breve"],["ŏ","obreve","Latin Small Letter O With Breve"],["Ő","Ohungarumlaut","Latin Capital Letter O With Double Acute"],["ő","ohungarumlaut","Latin Small Letter O With Double Acute"],["Œ","OE","Latin Capital Ligature Oe"],["œ","oe","Latin Small Ligature Oe"],["Ŕ","Racute","Latin Capital Letter R With Acute"],["ŕ","racute","Latin Small Letter R With Acute"],["Ŗ","uni0156","Latin Capital Letter R With Cedilla"],["ŗ","uni0157","Latin Small Letter R With Cedilla"],["Ř","Rcaron","Latin Capital Letter R With Caron"],["ř","rcaron","Latin Small Letter R With Caron"],["Ś","Sacute","Latin Capital Letter S With Acute"],["ś","sacute","Latin Small Letter S With Acute"],["Ŝ","Scircumflex","Latin Capital Letter S With Circumflex"],["ŝ","scircumflex","Latin Small Letter S With Circumflex"],["Ş","Scedilla","Latin Capital Letter S With Cedilla"],["ş","scedilla","Latin Small Letter S With Cedilla"],["Š","Scaron","Latin Capital Letter S With Caron"],["š","scaron","Latin Small Letter S With Caron"],["Ţ","uni0162","Latin Capital Letter T With Cedilla"],["ţ","uni0163","Latin Small Letter T With Cedilla"],["Ť","Tcaron","Latin Capital Letter T With Caron"],["ť","tcaron","Latin Small Letter T With Caron"],["Ŧ","Tbar","Latin Capital Letter T With Stroke"],["ŧ","tbar","Latin Small Letter T With Stroke"],["Ũ","Utilde","Latin Capital Letter U With Tilde"],["ũ","utilde","Latin Small Letter U With Tilde"],["Ū","Umacron","Latin Capital Letter U With Macron"],["ū","umacron","Latin Small Letter U With Macron"],["Ŭ","Ubreve","Latin Capital Letter U With Breve"],["ŭ","ubreve","Latin Small Letter U With Breve"],["Ů","Uring","Latin Capital Letter U With Ring Above"],["ů","uring","Latin Small Letter U With Ring Above"],["Ű","Uhungarumlaut","Latin Capital Letter U With Double Acute"],["ű","uhungarumlaut","Latin Small Letter U With Double Acute"],["Ų","Uogonek","Latin Capital Letter U With Ogonek"],["ų","uogonek","Latin Small Letter U With Ogonek"],["Ŵ","Wcircumflex","Latin Capital Letter W With Circumflex"],["ŵ","wcircumflex","Latin Small Letter W With Circumflex"],["Ŷ","Ycircumflex","Latin Capital Letter Y With Circumflex"],["ŷ","ycircumflex","Latin Small Letter Y With Circumflex"],["Ÿ","Ydieresis","Latin Capital Letter Y With Diaeresis"],["Ź","Zacute","Latin Capital Letter Z With Acute"],["ź","zacute","Latin Small Letter Z With Acute"],["Ż","Zdotaccent","Latin Capital Letter Z With Dot Above"],["ż","zdotaccent","Latin Small Letter Z With Dot Above"],["Ž","Zcaron","Latin Capital Letter Z With Caron"],["ž","zcaron","Latin Small Letter Z With Caron"],["ſ","longs","Latin Small Letter Long S"]]],["Latin Extended-B",[["Ə","uni018F","Latin Capital Letter Schwa"],["Ɛ","uni0190","Latin Capital Letter Open E"],["ƒ","florin","Latin Small Letter F With Hook"],["Ɣ","uni0194","Latin Capital Letter Gamma"],["Ɨ","uni0197","Latin Capital Letter I With Stroke"],["Ɲ","uni019D","Latin Capital Letter N With Left Hook"],["Ƶ","uni01B5","Latin Capital Letter Z With Stroke"],["ƶ","uni01B6","Latin Small Letter Z With Stroke"],["Ǎ","uni01CD","Latin Capital Letter A With Caron"],["ǎ","uni01CE","Latin Small Letter A With Caron"],["Ǐ","uni01CF","Latin Capital Letter I With Caron"],["ǐ","uni01D0","Latin Small Letter I With Caron"],["Ǒ","uni01D1","Latin Capital Letter O With Caron"],["ǒ","uni01D2","Latin Small Letter O With Caron"],["Ǔ","uni01D3","Latin Capital Letter U With Caron"],["ǔ","uni01D4","Latin Small Letter U With Caron"],["Ǧ","Gcaron","Latin Capital Letter G With Caron"],["ǧ","gcaron","Latin Small Letter G With Caron"],["Ǩ","uni01E8","Latin Capital Letter K With Caron"],["ǩ","uni01E9","Latin Small Letter K With Caron"],["Ǫ","uni01EA","Latin Capital Letter O With Ogonek"],["ǫ","uni01EB","Latin Small Letter O With Ogonek"],["Ǹ","uni01F8","Latin Capital Letter N With Grave"],["ǹ","uni01F9","Latin Small Letter N With Grave"],["Ǻ","Aringacute","Latin Capital Letter A With Ring Above And Acute"],["ǻ","aringacute","Latin Small Letter A With Ring Above And Acute"],["Ǽ","AEacute","Latin Capital Letter Ae With Acute"],["ǽ","aeacute","Latin Small Letter Ae With Acute"],["Ǿ","Oslashacute","Latin Capital Letter O With Stroke And Acute"],["ǿ","oslashacute","Latin Small Letter O With Stroke And Acute"],["Ș","uni0218","Latin Capital Letter S With Comma Below"],["ș","uni0219","Latin Small Letter S With Comma Below"],["Ț","uni021A","Latin Capital Letter T With Comma Below"],["ț","uni021B","Latin Small Letter T With Comma Below"],["Ȟ","uni021E","Latin Capital Letter H With Caron"],["ȟ","uni021F","Latin Small Letter H With Caron"],["Ȯ","uni022E","Latin Capital Letter O With Dot Above"],["ȯ","uni022F","Latin Small Letter O With Dot Above"],["Ȳ","uni0232","Latin Capital Letter Y With Macron"],["ȳ","uni0233","Latin Small Letter Y With Macron"],["ȷ","uni0237","Latin Small Letter Dotless J"],["Ʉ","uni0244","Latin Capital Letter U Bar"]]],["IPA and Modifiers",[["ə","uni0259","Latin Small Letter Schwa"],["ɛ","uni025B","Latin Small Letter Open E"],["ɣ","uni0263","Latin Small Letter Gamma"],["ɨ","uni0268","Latin Small Letter I With Stroke"],["ɲ","uni0272","Latin Small Letter N With Left Hook"],["ʉ","uni0289","Latin Small Letter U Bar"],["ʼ","uni02BC","Modifier Letter Apostrophe"],["ˆ","circumflex","Modifier Letter Circumflex Accent"],["ˇ","caron","Caron"],["ˉ","uni02C9","Modifier Letter Macron"],["˘","breve","Breve"],["˙","dotaccent","Dot Above"],["˚","ring","Ring Above"],["˛","ogonek","Ogonek"],["˜","tilde","Small Tilde"],["˝","hungarumlaut","Double Acute Accent"]]],["Greek",[["Δ","uni0394","Greek Capital Letter Delta"],["Σ","Sigma","Greek Capital Letter Sigma"],["Ω","uni03A9","Greek Capital Letter Omega"],["μ","uni03BC","Greek Small Letter Mu"],["π","pi","Greek Small Letter Pi"]]],["Latin Extended Additional",[["Ḃ","uni1E02","Latin Capital Letter B With Dot Above"],["ḃ","uni1E03","Latin Small Letter B With Dot Above"],["Ḋ","uni1E0A","Latin Capital Letter D With Dot Above"],["ḋ","uni1E0B","Latin Small Letter D With Dot Above"],["Ḍ","uni1E0C","Latin Capital Letter D With Dot Below"],["ḍ","uni1E0D","Latin Small Letter D With Dot Below"],["Ḏ","uni1E0E","Latin Capital Letter D With Line Below"],["ḏ","uni1E0F","Latin Small Letter D With Line Below"],["Ḑ","uni1E10","Latin Capital Letter D With Cedilla"],["ḑ","uni1E11","Latin Small Letter D With Cedilla"],["Ḟ","uni1E1E","Latin Capital Letter F With Dot Above"],["ḟ","uni1E1F","Latin Small Letter F With Dot Above"],["Ḡ","uni1E20","Latin Capital Letter G With Macron"],["ḡ","uni1E21","Latin Small Letter G With Macron"],["Ḣ","uni1E22","Latin Capital Letter H With Dot Above"],["ḣ","uni1E23","Latin Small Letter H With Dot Above"],["Ḥ","uni1E24","Latin Capital Letter H With Dot Below"],["ḥ","uni1E25","Latin Small Letter H With Dot Below"],["Ḫ","uni1E2A","Latin Capital Letter H With Breve Below"],["ḫ","uni1E2B","Latin Small Letter H With Breve Below"],["Ḷ","uni1E36","Latin Capital Letter L With Dot Below"],["ḷ","uni1E37","Latin Small Letter L With Dot Below"],["Ḹ","uni1E38","Latin Capital Letter L With Dot Below And Macron"],["ḹ","uni1E39","Latin Small Letter L With Dot Below And Macron"],["Ḻ","uni1E3A","Latin Capital Letter L With Line Below"],["ḻ","uni1E3B","Latin Small Letter L With Line Below"],["Ḿ","uni1E3E","Latin Capital Letter M With Acute"],["ḿ","uni1E3F","Latin Small Letter M With Acute"],["Ṁ","uni1E40","Latin Capital Letter M With Dot Above"],["ṁ","uni1E41","Latin Small Letter M With Dot Above"],["Ṃ","uni1E42","Latin Capital Letter M With Dot Below"],["ṃ","uni1E43","Latin Small Letter M With Dot Below"],["Ṅ","uni1E44","Latin Capital Letter N With Dot Above"],["ṅ","uni1E45","Latin Small Letter N With Dot Above"],["Ṇ","uni1E46","Latin Capital Letter N With Dot Below"],["ṇ","uni1E47","Latin Small Letter N With Dot Below"],["Ṉ","uni1E48","Latin Capital Letter N With Line Below"],["ṉ","uni1E49","Latin Small Letter N With Line Below"],["Ṗ","uni1E56","Latin Capital Letter P With Dot Above"],["ṗ","uni1E57","Latin Small Letter P With Dot Above"],["Ṛ","uni1E5A","Latin Capital Letter R With Dot Below"],["ṛ","uni1E5B","Latin Small Letter R With Dot Below"],["Ṝ","uni1E5C","Latin Capital Letter R With Dot Below And Macron"],["ṝ","uni1E5D","Latin Small Letter R With Dot Below And Macron"],["Ṟ","uni1E5E","Latin Capital Letter R With Line Below"],["ṟ","uni1E5F","Latin Small Letter R With Line Below"],["Ṡ","uni1E60","Latin Capital Letter S With Dot Above"],["ṡ","uni1E61","Latin Small Letter S With Dot Above"],["Ṣ","uni1E62","Latin Capital Letter S With Dot Below"],["ṣ","uni1E63","Latin Small Letter S With Dot Below"],["Ṫ","uni1E6A","Latin Capital Letter T With Dot Above"],["ṫ","uni1E6B","Latin Small Letter T With Dot Above"],["Ṭ","uni1E6C","Latin Capital Letter T With Dot Below"],["ṭ","uni1E6D","Latin Small Letter T With Dot Below"],["Ṯ","uni1E6E","Latin Capital Letter T With Line Below"],["ṯ","uni1E6F","Latin Small Letter T With Line Below"],["Ṽ","uni1E7C","Latin Capital Letter V With Tilde"],["ṽ","uni1E7D","Latin Small Letter V With Tilde"],["Ẁ","Wgrave","Latin Capital Letter W With Grave"],["ẁ","wgrave","Latin Small Letter W With Grave"],["Ẃ","Wacute","Latin Capital Letter W With Acute"],["ẃ","wacute","Latin Small Letter W With Acute"],["Ẅ","Wdieresis","Latin Capital Letter W With Diaeresis"],["ẅ","wdieresis","Latin Small Letter W With Diaeresis"],["Ẋ","uni1E8A","Latin Capital Letter X With Dot Above"],["ẋ","uni1E8B","Latin Small Letter X With Dot Above"],["Ẓ","uni1E92","Latin Capital Letter Z With Dot Below"],["ẓ","uni1E93","Latin Small Letter Z With Dot Below"],["ẗ","uni1E97","Latin Small Letter T With Diaeresis"],["ẞ","uni1E9E","Latin Capital Letter Sharp S"],["Ạ","uni1EA0","Latin Capital Letter A With Dot Below"],["ạ","uni1EA1","Latin Small Letter A With Dot Below"],["Ẹ","uni1EB8","Latin Capital Letter E With Dot Below"],["ẹ","uni1EB9","Latin Small Letter E With Dot Below"],["Ẽ","uni1EBC","Latin Capital Letter E With Tilde"],["ẽ","uni1EBD","Latin Small Letter E With Tilde"],["Ị","uni1ECA","Latin Capital Letter I With Dot Below"],["ị","uni1ECB","Latin Small Letter I With Dot Below"],["Ọ","uni1ECC","Latin Capital Letter O With Dot Below"],["ọ","uni1ECD","Latin Small Letter O With Dot Below"],["Ụ","uni1EE4","Latin Capital Letter U With Dot Below"],["ụ","uni1EE5","Latin Small Letter U With Dot Below"],["Ỳ","Ygrave","Latin Capital Letter Y With Grave"],["ỳ","ygrave","Latin Small Letter Y With Grave"],["Ỹ","uni1EF8","Latin Capital Letter Y With Tilde"],["ỹ","uni1EF9","Latin Small Letter Y With Tilde"]]],["General Punctuation",[["‒","figuredash","Figure Dash"],["–","endash","En Dash"],["—","emdash","Em Dash"],["―","uni2015","Horizontal Bar"],["‘","quoteleft","Left Single Quotation Mark"],["’","quoteright","Right Single Quotation Mark"],["‚","quotesinglbase","Single Low-9 Quotation Mark"],["‛","quotereversed","Single High-Reversed-9 Quotation Mark"],["“","quotedblleft","Left Double Quotation Mark"],["”","quotedblright","Right Double Quotation Mark"],["„","quotedblbase","Double Low-9 Quotation Mark"],["‟","uni201F","Double High-Reversed-9 Quotation Mark"],["†","dagger","Dagger"],["‡","daggerdbl","Double Dagger"],["•","bullet","Bullet"],["…","ellipsis","Horizontal Ellipsis"],["‰","perthousand","Per Mille Sign"],["′","minute","Prime"],["″","second","Double Prime"],["‹","guilsinglleft","Single Left-Pointing Angle Quotation Mark"],["›","guilsinglright","Single Right-Pointing Angle Quotation Mark"],["⁂","uni2042","Asterism"],["⁄","fraction","Fraction Slash"],["⁑","uni2051","Two Asterisks Aligned Vertically"]]],["Superscripts and Subscripts",[["⁰","uni2070","Superscript Zero"],["⁴","uni2074","Superscript Four"],["⁵","uni2075","Superscript Five"],["⁶","uni2076","Superscript Six"],["⁷","uni2077","Superscript Seven"],["⁸","uni2078","Superscript Eight"],["⁹","uni2079","Superscript Nine"],["₀","uni2080","Subscript Zero"],["₁","uni2081","Subscript One"],["₂","uni2082","Subscript Two"],["₃","uni2083","Subscript Three"],["₄","uni2084","Subscript Four"],["₅","uni2085","Subscript Five"],["₆","uni2086","Subscript Six"],["₇","uni2087","Subscript Seven"],["₈","uni2088","Subscript Eight"],["₉","uni2089","Subscript Nine"]]],["Currency",[["₡","colonmonetary","Colon Sign"],["₦","uni20A6","Naira Sign"],["₩","uni20A9","Won Sign"],["₪","uni20AA","New Sheqel Sign"],["₫","dong","Dong Sign"],["€","Euro","Euro Sign"],["₱","uni20B1","Peso Sign"],["₲","uni20B2","Guarani Sign"],["₴","uni20B4","Hryvnia Sign"],["₵","uni20B5","Cedi Sign"],["₸","uni20B8","Tenge Sign"],["₹","uni20B9","Indian Rupee Sign"],["₺","uni20BA","Turkish Lira Sign"],["₽","uni20BD","Ruble Sign"],["₿","uni20BF","Bitcoin Sign"]]],["Letterlike Symbols",[["№","uni2116","Numero Sign"],["℗","uni2117","Sound Recording Copyright"],["™","trademark","Trade Mark Sign"],["Ω","Omega","Ohm Sign"],["℮","estimated","Estimated Symbol"]]],["Number Forms",[["⅐","uni2150","Vulgar Fraction One Seventh"],["⅑","uni2151","Vulgar Fraction One Ninth"],["⅒","uni2152","Vulgar Fraction One Tenth"],["⅓","onethird","Vulgar Fraction One Third"],["⅔","twothirds","Vulgar Fraction Two Thirds"],["⅕","uni2155","Vulgar Fraction One Fifth"],["⅖","uni2156","Vulgar Fraction Two Fifths"],["⅗","uni2157","Vulgar Fraction Three Fifths"],["⅘","uni2158","Vulgar Fraction Four Fifths"],["⅙","uni2159","Vulgar Fraction One Sixth"],["⅚","uni215A","Vulgar Fraction Five Sixths"],["⅛","oneeighth","Vulgar Fraction One Eighth"],["⅜","threeeighths","Vulgar Fraction Three Eighths"],["⅝","fiveeighths","Vulgar Fraction Five Eighths"],["⅞","seveneighths","Vulgar Fraction Seven Eighths"],["⅟","uni215F","Fraction Numerator One"],["Ⅰ","uni2160","Roman Numeral One"],["Ⅱ","uni2161","Roman Numeral Two"],["Ⅲ","uni2162","Roman Numeral Three"],["Ⅳ","uni2163","Roman Numeral Four"],["Ⅴ","uni2164","Roman Numeral Five"],["Ⅵ","uni2165","Roman Numeral Six"],["Ⅶ","uni2166","Roman Numeral Seven"],["Ⅷ","uni2167","Roman Numeral Eight"],["Ⅸ","uni2168","Roman Numeral Nine"],["Ⅹ","uni2169","Roman Numeral Ten"],["Ⅺ","uni216A","Roman Numeral Eleven"],["Ⅻ","uni216B","Roman Numeral Twelve"],["Ⅼ","uni216C","Roman Numeral Fifty"],["Ⅽ","uni216D","Roman Numeral One Hundred"],["Ⅾ","uni216E","Roman Numeral Five Hundred"],["Ⅿ","uni216F","Roman Numeral One Thousand"],["ⅰ","uni2170","Small Roman Numeral One"],["ⅱ","uni2171","Small Roman Numeral Two"],["ⅲ","uni2172","Small Roman Numeral Three"],["ⅳ","uni2173","Small Roman Numeral Four"],["ⅴ","uni2174","Small Roman Numeral Five"],["ⅵ","uni2175","Small Roman Numeral Six"],["ⅶ","uni2176","Small Roman Numeral Seven"],["ⅷ","uni2177","Small Roman Numeral Eight"],["ⅸ","uni2178","Small Roman Numeral Nine"],["ⅹ","uni2179","Small Roman Numeral Ten"],["ⅺ","uni217A","Small Roman Numeral Eleven"],["ⅻ","uni217B","Small Roman Numeral Twelve"],["ⅼ","uni217C","Small Roman Numeral Fifty"],["ⅽ","uni217D","Small Roman Numeral One Hundred"],["ⅾ","uni217E","Small Roman Numeral Five Hundred"],["ⅿ","uni217F","Small Roman Numeral One Thousand"],["↉","uni2189","Vulgar Fraction Zero Thirds"]]],["Arrows",[["←","arrowleft","Leftwards Arrow"],["↑","arrowup","Upwards Arrow"],["→","arrowright","Rightwards Arrow"],["↓","arrowdown","Downwards Arrow"],["↖","uni2196","North West Arrow"],["↗","uni2197","North East Arrow"],["↘","uni2198","South East Arrow"],["↙","uni2199","South West Arrow"],["↥","uni21A5","Upwards Arrow From Bar"],["↩","uni21A9","Leftwards Arrow With Hook"],["↪","uni21AA","Rightwards Arrow With Hook"],["↰","uni21B0","Upwards Arrow With Tip Leftwards"],["↱","uni21B1","Upwards Arrow With Tip Rightwards"],["↲","uni21B2","Downwards Arrow With Tip Leftwards"],["↳","uni21B3","Downwards Arrow With Tip Rightwards"],["↺","uni21BA","Anticlockwise Open Circle Arrow"],["↻","uni21BB","Clockwise Open Circle Arrow"],["⇄","uni21C4","Rightwards Arrow Over Leftwards Arrow"],["⇇","uni21C7","Leftwards Paired Arrows"],["⇈","uni21C8","Upwards Paired Arrows"],["⇉","uni21C9","Rightwards Paired Arrows"],["⇊","uni21CA","Downwards Paired Arrows"],["⇤","uni21E4","Leftwards Arrow To Bar"],["⇥","uni21E5","Rightwards Arrow To Bar"],["⇱","uni21F1","North West Arrow To Corner"],["⇲","uni21F2","South East Arrow To Corner"],["⤓","uni2913","Downwards Arrow To Bar"],["⬎","uni2B0E","Rightwards Arrow With Tip Downwards"],["⬏","uni2B0F","Rightwards Arrow With Tip Upwards"],["⬐","uni2B10","Leftwards Arrow With Tip Downwards"],["⬑","uni2B11","Leftwards Arrow With Tip Upwards"]]],["Math Operators",[["∂","partialdiff","Partial Differential"],["∆","Delta","Increment"],["∏","product","N-Ary Product"],["∑","summation","N-Ary Summation"],["−","minus","Minus Sign"],["∕","uni2215","Division Slash"],["∙","uni2219","Bullet Operator"],["√","radical","Square Root"],["∞","infinity","Infinity"],["∫","integral","Integral"],["≈","approxequal","Almost Equal To"],["≠","notequal","Not Equal To"],["≡","equivalence","Identical To"],["≤","lessequal","Less-Than Or Equal To"],["≥","greaterequal","Greater-Than Or Equal To"]]],["Enclosed Alphanumerics",[["①","uni2780","Circled Digit One"],["②","uni2781","Circled Digit Two"],["③","uni2782","Circled Digit Three"],["④","uni2783","Circled Digit Four"],["⑤","uni2784","Circled Digit Five"],["⑥","uni2785","Circled Digit Six"],["⑦","uni2786","Circled Digit Seven"],["⑧","uni2787","Circled Digit Eight"],["⑨","uni2788","Circled Digit Nine"],["⓿","u1F10C","Negative Circled Digit Zero"],["🄋","u1F10B","Dingbat Circled Sans-Serif Digit Zero"],["🄌","u1F10C","Dingbat Negative Circled Sans-Serif Digit Zero"]]],["Dingbats",[["❶","uni278A","Dingbat Negative Circled Digit One"],["❷","uni278B","Dingbat Negative Circled Digit Two"],["❸","uni278C","Dingbat Negative Circled Digit Three"],["❹","uni278D","Dingbat Negative Circled Digit Four"],["❺","uni278E","Dingbat Negative Circled Digit Five"],["❻","uni278F","Dingbat Negative Circled Digit Six"],["❼","uni2790","Dingbat Negative Circled Digit Seven"],["❽","uni2791","Dingbat Negative Circled Digit Eight"],["❾","uni2792","Dingbat Negative Circled Digit Nine"],["➀","uni2780","Dingbat Circled Sans-Serif Digit One"],["➁","uni2781","Dingbat Circled Sans-Serif Digit Two"],["➂","uni2782","Dingbat Circled Sans-Serif Digit Three"],["➃","uni2783","Dingbat Circled Sans-Serif Digit Four"],["➄","uni2784","Dingbat Circled Sans-Serif Digit Five"],["➅","uni2785","Dingbat Circled Sans-Serif Digit Six"],["➆","uni2786","Dingbat Circled Sans-Serif Digit Seven"],["➇","uni2787","Dingbat Circled Sans-Serif Digit Eight"],["➈","uni2788","Dingbat Circled Sans-Serif Digit Nine"],["➊","uni278A","Dingbat Negative Circled Sans-Serif Digit One"],["➋","uni278B","Dingbat Negative Circled Sans-Serif Digit Two"],["➌","uni278C","Dingbat Negative Circled Sans-Serif Digit Three"],["➍","uni278D","Dingbat Negative Circled Sans-Serif Digit Four"],["➎","uni278E","Dingbat Negative Circled Sans-Serif Digit Five"],["➏","uni278F","Dingbat Negative Circled Sans-Serif Digit Six"],["➐","uni2790","Dingbat Negative Circled Sans-Serif Digit Seven"],["➑","uni2791","Dingbat Negative Circled Sans-Serif Digit Eight"],["➒","uni2792","Dingbat Negative Circled Sans-Serif Digit Nine"]]],["Ligatures",[["ﬀ","uniFB00","Latin Small Ligature Ff"],["ﬁ","fi","Latin Small Ligature Fi"],["ﬂ","fl","Latin Small Ligature Fl"],["ﬃ","uniFB03","Latin Small Ligature Ffi"],["ﬄ","uniFB04","Latin Small Ligature Ffl"]]]];

  const NAMESPACE_SVG = 'http://www.w3.org/2000/svg';
  const radice = document.documentElement;
  const trova = (id) => document.getElementById(id);
  const limita = (valore, min, max) => Math.min(max, Math.max(min, valore));
  const casuale = (lista) => lista[Math.floor(Math.random() * lista.length)];
  const scrivi = (elemento, testo) => {
    if (elemento) elemento.textContent = String(testo);
  };
  const istanzaVicina = (peso) =>
    ISTANZE.reduce((migliore, voce) => (Math.abs(voce[0] - peso) < Math.abs(migliore[0] - peso) ? voce : migliore));
  const schermoPiccolo = () => matchMedia('(max-width: 900px)').matches;

  function creaSvg(tag, attributi = {}, genitore = null) {
    const elemento = document.createElementNS(NAMESPACE_SVG, tag);
    Object.entries(attributi).forEach(([nome, valore]) => elemento.setAttribute(nome, String(valore)));
    if (genitore) genitore.append(elemento);
    return elemento;
  }

  const misuratore = document.createElement('canvas').getContext('2d');

  const apertura = trova('apertura');

  function posizionaGuide() {
    const titolo = trova('titolo');
    const scatola = apertura.getBoundingClientRect();
    const corpo = parseFloat(getComputedStyle(titolo).fontSize);
    misuratore.font = `800 ${corpo}px "Unisoft77"`;
    const maiuscola = misuratore.measureText('H').actualBoundingBoxAscent;
    const base = trova('ancora-titolo').getBoundingClientRect().top - scatola.top;
    const fineUni = trova('titolo-uni').getBoundingClientRect().left - scatola.left + misuratore.measureText('UNI').actualBoundingBoxRight;
    const sinistra = titolo.offsetLeft;
    const destra = titolo.offsetLeft + titolo.offsetWidth;
    const pallini = trova('pallini').getBoundingClientRect();
    const crediti = trova('crediti').getBoundingClientRect();
    const valori = {
      alto: crediti.top - scatola.top,
      crediti: crediti.bottom - scatola.top,
      maiuscole: base - maiuscola,
      base,
      sinistra,
      'fine-uni': fineUni,
      pallini: pallini.left - scatola.left,
      destra,
    };
    apertura.style.setProperty('--larghezza-uni', `${fineUni - sinistra}px`);
    apertura.style.setProperty('--fine-verticali', `${base}px`);
    trova('guide').querySelectorAll('.guida').forEach((guida) => {
      const valore = `${Math.round(valori[guida.dataset.guida])}px`;
      guida.style.setProperty(guida.classList.contains('orizzontale') ? '--y' : '--x', valore);
    });
  }

  async function adattaTitolo() {
    const titolo = trova('titolo');
    await document.fonts.load('800 100px "Unisoft77"', 'UNISOFT77').catch(() => {});
    misuratore.font = '800 100px "Unisoft77"';
    const misura = misuratore.measureText('UNISOFT77');
    const larghezza = misura.actualBoundingBoxLeft + misura.actualBoundingBoxRight;
    if (larghezza) {
      const scala = titolo.clientWidth / larghezza;
      titolo.style.setProperty('--corpo-titolo', `${scala * 100}px`);
      titolo.style.setProperty('--spostamento', `${misura.actualBoundingBoxLeft * scala}px`);
    }
    requestAnimationFrame(posizionaGuide);
  }

  adattaTitolo();
  addEventListener('resize', adattaTitolo);

  const pallini = trova('pallini');

  function impostaTinta(tinta) {
    if (tinta === 'blu') radice.removeAttribute('data-tinta');
    else radice.dataset.tinta = tinta;
    pallini.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tinta === tinta)));
    try {
      localStorage.setItem('uni-tinta', tinta);
    } catch {}
  }

  pallini.addEventListener('click', (e) => {
    const bottone = e.target.closest('button[data-tinta]');
    if (bottone) impostaTinta(bottone.dataset.tinta);
  });

  try {
    const salvata = localStorage.getItem('uni-tinta');
    if (['giallo', 'blu', 'magenta'].includes(salvata)) impostaTinta(salvata);
  } catch {}

  const sezioneAssi = trova('assi');
  const glifoAssi = trova('assi-glifo');
  const vociAssi = Array.from(document.querySelectorAll('#istanze li'));

  const palcoAssi = sezioneAssi.querySelector('.assi-palco');
  let altoPalco = 0;

  function misuraPalco() {
    const altezza = palcoAssi.offsetHeight;
    altoPalco = Math.max(16, (innerHeight - altezza) / 2);
    sezioneAssi.style.setProperty('--altezza-palco', `${altezza}px`);
    sezioneAssi.style.setProperty('--alto-palco', `${altoPalco}px`);
    aggiornaAssi();
  }

  function aggiornaAssi() {
    const riquadro = sezioneAssi.getBoundingClientRect();
    const corsa = riquadro.height - palcoAssi.offsetHeight;
    const progresso = limita((altoPalco - riquadro.top) / corsa, 0, 1);
    const corsivo = progresso >= FINE_TONDO;
    const peso = corsivo
      ? PESO_MAX - limita((progresso - INIZIO_CORSIVO) / (1 - INIZIO_CORSIVO), 0, 1) * (PESO_MAX - PESO_MIN)
      : PESO_MIN + limita(progresso / FINE_TONDO, 0, 1) * (PESO_MAX - PESO_MIN);
    const valore = Math.round(peso);
    const [pesoIstanza] = istanzaVicina(valore);
    glifoAssi.style.setProperty('--peso-assi', String(valore));
    glifoAssi.style.setProperty('--stile-assi', corsivo ? 'italic' : 'normal');
    trova('assi-progresso').style.setProperty('--progresso', progresso.toFixed(3));
    scrivi(trova('assi-peso'), `wght ${valore}`);
    scrivi(trova('assi-stile'), corsivo ? 'Italic' : 'Roman');
    vociAssi.forEach((voce) => {
      const attiva = voce.hasAttribute('data-corsivo') ? corsivo : !corsivo && Number(voce.dataset.peso) === pesoIstanza;
      voce.classList.toggle('attivo', attiva);
    });
  }

  addEventListener('scroll', aggiornaAssi, { passive: true });
  addEventListener('resize', misuraPalco);
  new ResizeObserver(misuraPalco).observe(palcoAssi);

  const vista = trova('vista');
  const svgVista = creaSvg('svg', { viewBox: '-750 -1113 1500 1500', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true' }, vista);
  METRICHE.forEach(([y, nome, valore]) => {
    creaSvg('line', { x1: -718, x2: 718, y1: y, y2: y }, svgVista);
    creaSvg('text', { class: 'scritta-linea', x: -718, y: y + 32 }, svgVista).textContent = nome;
    creaSvg('text', { class: 'scritta-linea', x: 718, y: y + 32, 'text-anchor': 'end' }, svgVista).textContent = String(valore);
  });
  const gruppoGlifo = creaSvg('g', {}, svgVista);
  const lineaSinistra = creaSvg('line', { x1: 0, x2: 0, y1: -1113, y2: 387 }, gruppoGlifo);
  const lineaDestra = creaSvg('line', { x1: 0, x2: 0, y1: -1113, y2: 387 }, gruppoGlifo);
  const glifoVista = creaSvg('text', { class: 'glifo-vista', x: 0, y: 0, 'font-size': 1000 }, gruppoGlifo);
  const misure = ['sinistra', 'larghezza', 'destra'].map(() => creaSvg('text', { class: 'scritta-linea', y: 372, 'text-anchor': 'middle' }, gruppoGlifo));

  let glifoScelto = 'A';

  function disegnaVista() {
    const stile = getComputedStyle(radice);
    const peso = stile.getPropertyValue('--peso-prova').trim() || '600';
    const corsivo = stile.getPropertyValue('--stile-prova').trim() === 'italic';
    misuratore.font = `${corsivo ? 'italic ' : ''}${peso} 1000px "Unisoft77"`;
    const misura = misuratore.measureText(glifoScelto);
    const larghezza = Math.round(misura.width);
    const sinistra = Math.round(-misura.actualBoundingBoxLeft);
    const destra = Math.round(misura.width - misura.actualBoundingBoxRight);
    glifoVista.textContent = glifoScelto;
    gruppoGlifo.setAttribute('transform', `translate(${-larghezza / 2} 0)`);
    lineaDestra.setAttribute('x1', larghezza);
    lineaDestra.setAttribute('x2', larghezza);
    [[misure[0], -40, sinistra], [misure[1], larghezza / 2, larghezza], [misure[2], larghezza + 40, destra]].forEach(([testo, x, valore]) => {
      testo.setAttribute('x', x);
      testo.textContent = String(valore);
    });
  }

  const elenco = trova('elenco-glifi');
  const scheda = trova('scheda');
  const tuttiIGlifi = new Map();

  elenco.replaceChildren(
    ...BLOCCHI.map(([nomeBlocco, glifi]) => {
      const blocco = document.createElement('div');
      blocco.className = 'blocco-unicode';
      const titolo = document.createElement('h4');
      titolo.textContent = nomeBlocco;
      const conteggio = document.createElement('span');
      conteggio.textContent = String(glifi.length);
      titolo.append(conteggio);
      const celle = document.createElement('div');
      celle.className = 'celle';
      glifi.forEach(([carattere, nomeGlifo, nomeUnicode]) => {
        tuttiIGlifi.set(carattere, { nomeGlifo, nomeUnicode });
        const bottone = document.createElement('button');
        bottone.type = 'button';
        bottone.dataset.glifo = carattere;
        bottone.setAttribute('aria-pressed', 'false');
        bottone.setAttribute('aria-label', nomeUnicode || carattere);
        const codice = document.createElement('small');
        codice.textContent = carattere.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
        bottone.append(codice, carattere);
        celle.append(bottone);
      });
      blocco.append(titolo, celle);
      return blocco;
    }),
  );
  scrivi(trova('conta-glifi'), `${tuttiIGlifi.size} glyphs`);

  function mostraGlifo(carattere) {
    glifoScelto = carattere;
    const codice = carattere.codePointAt(0);
    const esadecimale = codice.toString(16).toUpperCase();
    const info = tuttiIGlifi.get(carattere) ?? {};
    scrivi(trova('info-nome-glifo'), info.nomeGlifo ?? carattere);
    scrivi(trova('info-nome-unicode'), info.nomeUnicode || '—');
    scrivi(trova('info-decimale'), codice);
    scrivi(trova('info-esadecimale'), esadecimale.padStart(4, '0'));
    scrivi(trova('info-entita'), `&#x${esadecimale};`);
    scrivi(trova('copia'), carattere);
    elenco.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    elenco.querySelector(`[data-glifo="${CSS.escape(carattere)}"]`)?.setAttribute('aria-pressed', 'true');
    disegnaVista();
  }

  elenco.addEventListener('click', (e) => {
    const bottone = e.target.closest('button[data-glifo]');
    if (bottone) mostraGlifo(bottone.dataset.glifo);
  });
  elenco.addEventListener('pointerover', (e) => {
    const bottone = e.target.closest('button[data-glifo]');
    if (bottone && e.pointerType === 'mouse') mostraGlifo(bottone.dataset.glifo);
  });

  new ResizeObserver(() => {
    if (schermoPiccolo()) elenco.style.removeProperty('--altezza-elenco');
    else elenco.style.setProperty('--altezza-elenco', `${scheda.offsetHeight}px`);
  }).observe(scheda);

  trova('copia').addEventListener('click', async () => {
    const bottone = trova('copia');
    try {
      await navigator.clipboard.writeText(glifoScelto);
      scrivi(bottone, `${glifoScelto} copied`);
    } catch {
      scrivi(bottone, 'Copy not available');
    }
    setTimeout(() => scrivi(bottone, glifoScelto), 1400);
  });

  const cursorePeso = trova('cursore-peso');
  const cursoreCorpo = trova('cursore-corpo');
  const interruttore = trova('interruttore-corsivo');
  const testoProva = trova('prova-testo');

  function riempi(cursore) {
    const quota = ((cursore.value - cursore.min) / (cursore.max - cursore.min)) * 100;
    cursore.style.setProperty('--riempito', `${quota}%`);
  }

  function aggiornaProva() {
    radice.style.setProperty('--peso-prova', cursorePeso.value);
    radice.style.setProperty('--corpo-prova', `${cursoreCorpo.value}px`);
    scrivi(trova('valore-peso'), cursorePeso.value);
    scrivi(trova('valore-corpo'), cursoreCorpo.value);
    riempi(cursorePeso);
    riempi(cursoreCorpo);
    disegnaVista();
  }

  cursorePeso.addEventListener('input', aggiornaProva);
  cursoreCorpo.addEventListener('input', aggiornaProva);
  interruttore.addEventListener('click', () => {
    const acceso = interruttore.getAttribute('aria-checked') !== 'true';
    interruttore.setAttribute('aria-checked', String(acceso));
    radice.style.setProperty('--stile-prova', acceso ? 'italic' : 'normal');
    disegnaVista();
  });
  testoProva.addEventListener('keydown', (e) => e.stopPropagation());

  function creaCarta({ carta, colore }, tag = 'div') {
    const elemento = document.createElement(tag);
    elemento.className = 'carta';
    if (carta === 'cambia') elemento.classList.add('cambia');
    else {
      elemento.append(carta);
      elemento.dataset.segno = carta;
    }
    if (carta === '+2') elemento.classList.add('piccolo-testo');
    if (colore) elemento.dataset.colore = colore;
    const nome = carta === 'cambia' ? 'Change color' : `${NOMI_COLORI[colore] ?? ''} ${carta === '/' ? 'slash' : carta}`;
    elemento.setAttribute('aria-label', nome.trim());
    return elemento;
  }

  trova('nastro').replaceChildren(...[...CARTE_NASTRO, ...CARTE_NASTRO].map((carta) => creaCarta(carta)));

  const el = {
    piano: trova('piano'),
    pila: trova('pila'),
    mano: trova('mano'),
    messaggio: trova('messaggio'),
    turnoTavolo: trova('turno-tavolo'),
    statoCamera: trova('stato-camera'),
    pesca: trova('pesca'),
    webcam: trova('webcam'),
    ultimaCarta: trova('last-card'),
    turno: trova('turn'),
    evento: trova('event'),
  };

  let mano = [];

  function nuovaCarta() {
    const sorte = Math.random();
    const colore = casuale(COLORI);
    const inclinazione = Math.round(Math.random() * 9 - 6);
    const scarto = Math.round(Math.random() * 4);
    if (sorte < 0.06) return { carta: 'cambia', inclinazione, scarto };
    if (sorte < 0.14) return { carta: '+2', colore, inclinazione, scarto };
    if (sorte < 0.24) return { carta: '/', colore, inclinazione, scarto };
    return { carta: String(Math.floor(Math.random() * 10)), colore, inclinazione, scarto };
  }

  function disegnaMano() {
    el.mano.replaceChildren(
      ...mano.map((carta, i) => {
        const bottone = creaCarta(carta, 'button');
        bottone.type = 'button';
        bottone.dataset.indice = String(i);
        bottone.style.setProperty('--ventaglio', `${carta.inclinazione ?? 0}deg`);
        bottone.style.setProperty('--scarto', `${carta.scarto ?? 0}%`);
        bottone.append(document.createElement('i'));
        return bottone;
      }),
    );
  }

  function riempiMano() {
    while (mano.length < CARTE_IN_MANO) mano.push(nuovaCarta());
    disegnaMano();
  }

  function aggiungiCarte(quante) {
    for (let i = 0; i < quante && mano.length < MASSIMO_MANO; i += 1) mano.push(nuovaCarta());
    disegnaMano();
  }

  let videoAttivo = null;
  let ultimaFirma = null;

  function mostraPila() {
    if (videoAttivo) return;
    if (!UniDashboard.partitaIniziata()) {
      ultimaFirma = null;
      const vuoto = document.createElement('p');
      vuoto.className = 'vuoto';
      vuoto.textContent = 'Play zone';
      el.pila.replaceChildren(vuoto);
      return;
    }
    const testo = el.ultimaCarta.textContent.trim();
    const carta = testo === 'change color' ? { carta: 'cambia' } : { carta: testo, colore: radice.dataset.colore ?? 'blu' };
    const firma = `${el.turno.textContent}-${carta.carta}-${carta.colore}`;
    if (firma === ultimaFirma) return;
    ultimaFirma = firma;
    const inAttesa = el.pila.querySelector('.carta[data-in-attesa]');
    if (inAttesa && carta.carta === 'cambia') {
      delete inAttesa.dataset.inAttesa;
      return;
    }
    inAttesa?.remove();
    const precedente = el.pila.querySelector('.carta:not(.sotto)');
    el.pila.querySelectorAll('.vuoto, .carta.sotto').forEach((vecchia) => vecchia.remove());
    precedente?.classList.add('sotto');
    const nuova = creaCarta(carta);
    if (carta.carta === 'cambia' && radice.dataset.colore) nuova.dataset.scelto = radice.dataset.colore;
    nuova.style.setProperty('--rotazione', `${Math.round(Math.random() * 16 - 8)}deg`);
    el.pila.append(nuova);
  }

  function mettiCambioInCima() {
    if (videoAttivo || el.pila.querySelector('.carta[data-in-attesa]')) return;
    const precedente = el.pila.querySelector('.carta:not(.sotto)');
    el.pila.querySelectorAll('.vuoto, .carta.sotto').forEach((vecchia) => vecchia.remove());
    precedente?.classList.add('sotto');
    const nuova = creaCarta({ carta: 'cambia' });
    nuova.dataset.inAttesa = '';
    nuova.style.setProperty('--rotazione', `${Math.round(Math.random() * 16 - 8)}deg`);
    el.pila.append(nuova);
  }

  new MutationObserver(() => {
    if (radice.hasAttribute('data-cambio-colore')) mettiCambioInCima();
    else if (!UniDashboard.partitaIniziata() || el.pila.querySelector('.carta[data-in-attesa]')) {
      setTimeout(() => {
        const rimasta = el.pila.querySelector('.carta[data-in-attesa]');
        if (rimasta && !radice.hasAttribute('data-cambio-colore')) {
          rimasta.remove();
          ultimaFirma = null;
          mostraPila();
        }
      }, 50);
    }
  }).observe(radice, { attributes: true, attributeFilter: ['data-cambio-colore'] });

  function raccontaPartita() {
    const iniziata = UniDashboard.partitaIniziata();
    const evento = el.evento.textContent;
    scrivi(el.turnoTavolo, `Turn ${(iniziata ? el.turno.textContent : '0').padStart(2, '0')}`);
    if (!iniziata) scrivi(el.messaggio, 'Tap a card to play it.');
    else if (evento.includes('italic on')) scrivi(el.messaggio, 'Slash: italic on. The next cards stay italic until another slash.');
    else if (evento.includes('italic off')) scrivi(el.messaggio, 'Slash: back to roman.');
    else if (evento) scrivi(el.messaggio, evento[0].toUpperCase() + evento.slice(1) + '.');
  }

  const osservaPartita = new MutationObserver(() => {
    mostraPila();
    raccontaPartita();
  });
  ['last-card', 'turn', 'event'].forEach((id) => {
    const elemento = trova(id);
    if (elemento) osservaPartita.observe(elemento, { childList: true, characterData: true, subtree: true });
  });
  new MutationObserver(mostraPila).observe(radice, { attributes: true, attributeFilter: ['data-colore'] });

  const schermataCambio = trova('cambio-colore');
  const quadratoCambio = trova('quadrato-cambio');
  const PAUSA_CAMBIO = 1000;
  let passoCambio = 0;
  let giroCambio = null;
  let chiusuraCambio = null;

  function durataPassoCambio() {
    const secondi = parseFloat(getComputedStyle(schermataCambio).getPropertyValue('--durata-passo'));
    return Number.isFinite(secondi) ? secondi * 1000 : 600;
  }

  function segnaSceltaSullaPila(colore) {
    const carta = el.pila.querySelector('.carta.cambia:not(.sotto)');
    if (carta) carta.dataset.scelto = colore;
  }

  function mostraPassoCambio(numero) {
    passoCambio = numero;
    quadratoCambio.dataset.colore = COLORI[passoCambio % COLORI.length];
    quadratoCambio.style.setProperty('--passo', String(passoCambio));
    segnaSceltaSullaPila(quadratoCambio.dataset.colore);
  }

  function fermaGiroCambio() {
    clearInterval(giroCambio);
    clearTimeout(chiusuraCambio);
    giroCambio = null;
    chiusuraCambio = null;
  }

  function chiudiSchermataCambio() {
    schermataCambio.hidden = true;
    schermataCambio.parentElement.classList.remove('cambio-aperto');
  }

  window.UniCambioColore = Object.freeze({
    apri() {
      fermaGiroCambio();
      mostraPassoCambio(0);
      schermataCambio.hidden = false;
      schermataCambio.parentElement.classList.add('cambio-aperto');
      quadratoCambio.focus({ preventScroll: true });
      scrivi(el.messaggio, 'Change color: tap the square when it shows the color you want, or press r, y or b.');
      requestAnimationFrame(() => requestAnimationFrame(() => mostraPassoCambio(passoCambio + 1)));
      giroCambio = setInterval(() => mostraPassoCambio(passoCambio + 1), durataPassoCambio());
    },
    chiudi(colore) {
      fermaGiroCambio();
      if (!COLORI.includes(colore)) {
        chiudiSchermataCambio();
        return;
      }
      quadratoCambio.dataset.colore = colore;
      segnaSceltaSullaPila(colore);
      scrivi(el.messaggio, `Color changed to ${NOMI_COLORI[colore]}. Back to Light 300.`);
      chiusuraCambio = setTimeout(chiudiSchermataCambio, PAUSA_CAMBIO);
    },
  });

  quadratoCambio.addEventListener('click', () => {
    if (radice.hasAttribute('data-cambio-colore')) window.scegliColore(quadratoCambio.dataset.colore);
  });

  el.mano.addEventListener('click', (e) => {
    const bottone = e.target.closest('button.carta');
    if (!bottone || radice.hasAttribute('data-cambio-colore')) return;
    const [scelta] = mano.splice(Number(bottone.dataset.indice), 1);
    disegnaMano();
    if (scelta.carta === 'cambia') window.aspettaColore();
    else {
      window.giocaCarta(scelta.carta, scelta.colore);
      if (scelta.carta === '+2') aggiungiCarte(2);
    }
    setTimeout(riempiMano, 300);
  });

  el.pesca.addEventListener('click', () => {
    if (mano.length >= MASSIMO_MANO) {
      scrivi(el.messaggio, 'Your hand is full: play a card first.');
      return;
    }
    aggiungiCarte(1);
  });

  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    setTimeout(() => {
      mano = [];
      riempiMano();
      mostraPila();
      raccontaPartita();
    });
  });

  let flusso = null;
  let mani = null;
  let cicloMano = false;
  let pesoPrima = null;
  let ultimoPeso = null;
  let disegnoMano = null;

  function caricaScript(indirizzo) {
    return new Promise((fine, errore) => {
      const script = document.createElement('script');
      script.src = indirizzo;
      script.crossOrigin = 'anonymous';
      script.onload = fine;
      script.onerror = errore;
      document.head.append(script);
    });
  }

  function disegnaMani(punti) {
    if (!disegnoMano) return;
    if (!punti) {
      disegnoMano.replaceChildren();
      return;
    }
    const x = (p) => (1 - p.x) * 100;
    const y = (p) => p.y * 100;
    disegnoMano.replaceChildren(
      ...COLLEGAMENTI_MANO.map(([a, b]) => creaSvg('line', { x1: x(punti[a]), y1: y(punti[a]), x2: x(punti[b]), y2: y(punti[b]), 'vector-effect': 'non-scaling-stroke' })),
      ...punti.map((p) => creaSvg('circle', { cx: x(p), cy: y(p), r: 0.9 })),
    );
  }

  function pesoDallaMano(risultati) {
    const punti = risultati.multiHandLandmarks?.[0];
    disegnaMani(punti);
    if (!punti) {
      scrivi(el.statoCamera, 'Show your hand');
      return;
    }
    const altezza = limita((0.85 - punti[9].y) / 0.7, 0, 1);
    const peso = Math.round((PESO_MIN + altezza * (PESO_MAX - PESO_MIN)) / 10) * 10;
    scrivi(el.statoCamera, `Hand · wght ${peso}`);
    if (peso === ultimoPeso) return;
    ultimoPeso = peso;
    UniDashboard.cambiaStile({ peso });
  }

  async function accendiWebcam() {
    scrivi(el.messaggio, 'Asking for the camera…');
    try {
      flusso = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
    } catch {
      flusso = null;
      scrivi(el.messaggio, 'Camera not available. No problem: keep playing with the cards.');
      return;
    }
    pesoPrima = UniDashboard.pesoAttuale();
    el.webcam.setAttribute('aria-pressed', 'true');
    scrivi(el.webcam, 'Webcam off');
    videoAttivo = document.createElement('video');
    videoAttivo.muted = true;
    videoAttivo.playsInline = true;
    videoAttivo.srcObject = flusso;
    disegnoMano = creaSvg('svg', { class: 'mano-webcam', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    el.pila.replaceChildren(videoAttivo, disegnoMano);
    await videoAttivo.play().catch(() => {});
    scrivi(el.messaggio, 'Like at the end of the performance: raise your hand to push the weight up, lower it to make the glyph lighter.');
    scrivi(el.statoCamera, 'Loading hand tracking');

    try {
      if (!window.Hands) await caricaScript(`${MEDIAPIPE}/hands.js`);
      if (!mani) {
        mani = new Hands({ locateFile: (file) => `${MEDIAPIPE}/${file}` });
        mani.setOptions({ maxNumHands: 1, modelComplexity: 0, minDetectionConfidence: 0.6, minTrackingConfidence: 0.5 });
        mani.onResults(pesoDallaMano);
      }
      cicloMano = true;
      const passo = async () => {
        if (!cicloMano || !videoAttivo) return;
        if (videoAttivo.readyState >= 2) await mani.send({ image: videoAttivo }).catch(() => {});
        requestAnimationFrame(passo);
      };
      passo();
    } catch {
      scrivi(el.statoCamera, '');
      scrivi(el.messaggio, 'Hand tracking could not load. Keep playing with the cards.');
    }
  }

  function spegniWebcam() {
    cicloMano = false;
    flusso?.getTracks().forEach((traccia) => traccia.stop());
    flusso = null;
    videoAttivo = null;
    disegnoMano = null;
    ultimoPeso = null;
    ultimaFirma = null;
    el.webcam.setAttribute('aria-pressed', 'false');
    scrivi(el.webcam, 'Webcam on');
    scrivi(el.statoCamera, '');
    if (pesoPrima !== null) UniDashboard.cambiaStile({ peso: pesoPrima });
    pesoPrima = null;
    el.pila.replaceChildren();
    mostraPila();
    scrivi(el.messaggio, 'Tap a card to play it.');
  }

  el.webcam.addEventListener('click', () => (flusso ? spegniWebcam() : accendiWebcam()));

  riempiMano();
  mostraPila();
  raccontaPartita();
  aggiornaProva();
  mostraGlifo('A');
  aggiornaAssi();
  document.fonts.ready.then(() => {
    disegnaVista();
    adattaTitolo();
  });
  new ResizeObserver(posizionaGuide).observe(apertura);
})();
