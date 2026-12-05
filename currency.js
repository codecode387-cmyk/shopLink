/* ShopLink currency helper
   Load with: <script src="currency.js"></script>  (before any script that uses SL)

   SL.COUNTRIES   list of supported countries: { code, name, dial, cur, price }
                  price = monthly plan in that country's currency
                  Nigeria = ₦1,000. Everyone else = about $2 converted to local currency.
                  These are APPROXIMATE fallbacks. The live prices live in the Supabase
                  table plan_prices (see shoplink-multicountry.sql); signup.html loads them from there.
   SL.country(code)        -> country object (falls back to Nigeria)
   SL.money(amount, cur)   -> "₦12,000", "GH₵25", "$2", "£1.50" ...
*/
(function (w) {
  var SYMBOLS = {
    NGN: "₦", GHS: "GH₵", KES: "KSh ", ZAR: "R ", UGX: "USh ", TZS: "TSh ", RWF: "RF ", ETB: "Br ",
    ZMW: "K ", USD: "$", XAF: "FCFA ", XOF: "CFA ", EGP: "E£ ", MAD: "MAD ", GBP: "£", CAD: "CA$",
    INR: "₹", AED: "AED ", BRL: "R$"
  };

  // [ISO code, name, dial code, currency, monthly plan price in that currency]
  var COUNTRIES = [
    ["NG", "Nigeria", "234", "NGN", 1000],
    ["GH", "Ghana", "233", "GHS", 25],
    ["KE", "Kenya", "254", "KES", 260],
    ["ZA", "South Africa", "27", "ZAR", 35],
    ["UG", "Uganda", "256", "UGX", 7500],
    ["TZ", "Tanzania", "255", "TZS", 5300],
    ["RW", "Rwanda", "250", "RWF", 2900],
    ["ET", "Ethiopia", "251", "ETB", 280],
    ["ZM", "Zambia", "260", "ZMW", 50],
    ["ZW", "Zimbabwe", "263", "USD", 2],
    ["CM", "Cameroon", "237", "XAF", 1100],
    ["SN", "Senegal", "221", "XOF", 1100],
    ["CI", "Côte d’Ivoire", "225", "XOF", 1100],
    ["EG", "Egypt", "20", "EGP", 100],
    ["MA", "Morocco", "212", "MAD", 19],
    ["GB", "United Kingdom", "44", "GBP", 1.5],
    ["US", "United States", "1", "USD", 2],
    ["CA", "Canada", "1", "CAD", 3],
    ["IN", "India", "91", "INR", 170],
    ["AE", "United Arab Emirates", "971", "AED", 7],
    ["BR", "Brazil", "55", "BRL", 11]
  ].map(function (c) {
    return { code: c[0], name: c[1], dial: c[2], cur: c[3], price: c[4] };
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
