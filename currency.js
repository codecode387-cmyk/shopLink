/* ShopLink currency helper
   Load with: <script src="currency.js"></script>  (before any script that uses SL)

   SL.COUNTRIES   supported countries: { code, name, dial, cur, price, planCur }
                  cur     = currency the vendor sells in (shown on products)
                  price   = monthly plan price, planCur = currency that price is charged in
                  Nigeria pays ₦1,000. Everyone else pays about $2: in local currency where a local
                  price is listed, otherwise $2 in US dollars.
                  These are fallbacks. The live prices live in the Supabase table plan_prices,
                  which signup.html reads first (see the SQL files).
   SL.country(code)        -> country object (falls back to Nigeria)
   SL.money(amount, cur)   -> "₦12,000", "GH₵25", "$2", "£1.50" ...
*/
(function (w) {
  var SYMBOLS = {
    NGN: "₦", GHS: "GH₵", KES: "KSh ", ZAR: "R ", UGX: "USh ", TZS: "TSh ", RWF: "RF ", ETB: "Br ",
    ZMW: "K ", USD: "$", XAF: "FCFA ", XOF: "CFA ", EGP: "E£ ", MAD: "MAD ", GBP: "£", CAD: "CA$",
    INR: "₹", AED: "AED ", BRL: "R$", NAD: "N$", BWP: "P ", MWK: "MK ", MZN: "MT ", AOA: "Kz ",
    CDF: "FC ", SLE: "Le ", LRD: "L$ ", GMD: "D ", DZD: "DA ", TND: "DT ", MUR: "Rs ", PKR: "Rs ",
    BDT: "৳", PHP: "₱", IDR: "Rp ", MYR: "RM ", SAR: "SAR ", QAR: "QAR ", MXN: "MX$", COP: "COP ",
    AUD: "A$", EUR: "€", TRY: "₺", JMD: "J$"
  };

  // [ISO code, name, dial code, selling currency, monthly plan price, plan currency]
  var COUNTRIES = [
    ["NG", "Nigeria", "234", "NGN", 1000, "NGN"],
    ["GH", "Ghana", "233", "GHS", 25, "GHS"],
    ["KE", "Kenya", "254", "KES", 260, "KES"],
    ["ZA", "South Africa", "27", "ZAR", 35, "ZAR"],
    ["UG", "Uganda", "256", "UGX", 7500, "UGX"],
    ["TZ", "Tanzania", "255", "TZS", 5300, "TZS"],
    ["RW", "Rwanda", "250", "RWF", 2900, "RWF"],
    ["ET", "Ethiopia", "251", "ETB", 280, "ETB"],
    ["ZM", "Zambia", "260", "ZMW", 50, "ZMW"],
    ["ZW", "Zimbabwe", "263", "USD", 2, "USD"],
    ["CM", "Cameroon", "237", "XAF", 1100, "XAF"],
    ["SN", "Senegal", "221", "XOF", 1100, "XOF"],
    ["CI", "Côte d’Ivoire", "225", "XOF", 1100, "XOF"],
    ["EG", "Egypt", "20", "EGP", 100, "EGP"],
    ["MA", "Morocco", "212", "MAD", 19, "MAD"],
    ["GB", "United Kingdom", "44", "GBP", 1.5, "GBP"],
    ["US", "United States", "1", "USD", 2, "USD"],
    ["CA", "Canada", "1", "CAD", 3, "CAD"],
    ["IN", "India", "91", "INR", 170, "INR"],
    ["AE", "United Arab Emirates", "971", "AED", 7, "AED"],
    ["BR", "Brazil", "55", "BRL", 11, "BRL"],
    // Sell in local currency, billed $2 in US dollars
    ["NA", "Namibia", "264", "NAD", 2, "USD"],
    ["BW", "Botswana", "267", "BWP", 2, "USD"],
    ["MW", "Malawi", "265", "MWK", 2, "USD"],
    ["MZ", "Mozambique", "258", "MZN", 2, "USD"],
    ["AO", "Angola", "244", "AOA", 2, "USD"],
    ["CD", "DR Congo", "243", "CDF", 2, "USD"],
    ["SL", "Sierra Leone", "232", "SLE", 2, "USD"],
    ["LR", "Liberia", "231", "LRD", 2, "USD"],
    ["GM", "Gambia", "220", "GMD", 2, "USD"],
    ["BJ", "Benin", "229", "XOF", 2, "USD"],
    ["TG", "Togo", "228", "XOF", 2, "USD"],
    ["BF", "Burkina Faso", "226", "XOF", 2, "USD"],
    ["ML", "Mali", "223", "XOF", 2, "USD"],
    ["GA", "Gabon", "241", "XAF", 2, "USD"],
    ["DZ", "Algeria", "213", "DZD", 2, "USD"],
    ["TN", "Tunisia", "216", "TND", 2, "USD"],
    ["MU", "Mauritius", "230", "MUR", 2, "USD"],
    ["PK", "Pakistan", "92", "PKR", 2, "USD"],
    ["BD", "Bangladesh", "880", "BDT", 2, "USD"],
    ["PH", "Philippines", "63", "PHP", 2, "USD"],
    ["ID", "Indonesia", "62", "IDR", 2, "USD"],
    ["MY", "Malaysia", "60", "MYR", 2, "USD"],
    ["SA", "Saudi Arabia", "966", "SAR", 2, "USD"],
    ["QA", "Qatar", "974", "QAR", 2, "USD"],
    ["TR", "Türkiye", "90", "TRY", 2, "USD"],
    ["JM", "Jamaica", "1", "JMD", 2, "USD"],
    ["MX", "Mexico", "52", "MXN", 2, "USD"],
    ["CO", "Colombia", "57", "COP", 2, "USD"],
    ["AU", "Australia", "61", "AUD", 2, "USD"],
    ["IE", "Ireland", "353", "EUR", 2, "USD"],
    ["DE", "Germany", "49", "EUR", 2, "USD"],
    ["FR", "France", "33", "EUR", 2, "USD"],
    ["ES", "Spain", "34", "EUR", 2, "USD"],
    ["IT", "Italy", "39", "EUR", 2, "USD"],
    ["NL", "Netherlands", "31", "EUR", 2, "USD"]
  ].map(function (c) {
    return { code: c[0], name: c[1], dial: c[2], cur: c[3], price: c[4], planCur: c[5] };
  });

  // Nigeria first (it is the default), then A to Z
  COUNTRIES.sort(function (a, b) {
    if (a.code === "NG") return -1;
    if (b.code === "NG") return 1;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });

  function country(code) {
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].code === code) return COUNTRIES[i];
    return COUNTRIES[0];
  }

  function money(n, cur) {
    var v = Number(n);
    if (!isFinite(v)) v = 0;
    var c = String(cur || "NGN").toUpperCase();
    var s = SYMBOLS[c] != null ? SYMBOLS[c] : c + " ";
    var whole = Math.abs(v - Math.round(v)) < 0.005;
    return s + v.toLocaleString("en", {
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2
    });
  }

  w.SL = w.SL || {};
  w.SL.COUNTRIES = COUNTRIES;
  w.SL.SYMBOLS = SYMBOLS;
  w.SL.country = country;
  w.SL.money = money;
})(window);
