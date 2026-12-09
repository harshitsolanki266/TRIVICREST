// Set your WhatsApp number here: country code + number, digits only (e.g. 919876543210)
var PHONE = "919887674410";

// Spices catalog array: [Name, Category, Description, ImagePath]
var P = [
  ["Turmeric", "Ground", "Deep colour, earthy and warm.", "images/turmeric.jpg"],
  ["Red chilli", "Ground", "Bright heat for everyday cooking.", "images/chilli.jpg"],
  ["Coriander", "Ground", "Fresh, citrusy, a base for curries.", "images/coriander.jpg"],
  ["Cumin seeds", "Whole", "Aromatic seeds for tempering.", "images/Cumin Seeds (Zeera).jpg"],
  ["Black pepper", "Whole", "Sharp, bold heat from whole berries.", "images/black pepper.jpg"],
  ["Green cardamom", "Whole", "Sweet, floral pods for tea and desserts.", "images/Cardamom Background _ Кардамон.jpg"],
  ["Cloves", "Whole", "Strong and warming. A little goes far.", "images/clove (11).jpg"],

  ["Ginger", "Ground", "Warm, zesty spice for curries, teas, and baking.", "images/ginger.png"],
  ["Cinnamon", "Whole", "Sweet, aromatic wood bark for sweet and savory dishes.", "images/cinnamon.png"],
  ["Cassia", "Whole", "Pungent and intense woody bark, ideal for curries.", "images/cassia.png"],
  ["Garlic", "Ground", "Savory, pungent essential base seasoning.", "images/garlic.png"],
  ["Mustard", "Whole", "Nutty, pungent seeds essential for tempering.", "images/mustard.png"],
  ["Nutmeg", "Whole", "Warm, nutty seed with a distinct sweet aroma.", "images/nutmeg.png"],
  ["Mace", "Whole", "Delicate, lace-like aril with a subtle nutmeg flavor.", "images/mace.png"],
  ["All-Spice", "Whole", "Combines notes of cinnamon, nutmeg, and clove.", "images/allspice.png"],
  ["Tamarind", "Whole", "Tangy, sour pulp essential for chutneys and sambar.", "images/tamarind.png"],

  ["Fennel", "Seeds", "Sweet, liquorice-like flavor for digestion and cooking.", "images/fennel.png"],
  ["Fenugreek", "Seeds", "Slightly bitter, aromatic seeds for curries and pickles.", "images/fenugreek.png"],
  ["Aniseed", "Seeds", "Sweet, pungent liquorice aroma for tea and baking.", "images/aniseed.png"],
  ["Bishop's weed (Ajwain)", "Seeds", "Thyme-like intensity, great for digestion and breads.", "images/ajwain.png"],
  ["Caraway", "Seeds", "Earthy, anise-flavored seeds for breads and stews.", "images/caraway.png"],
  ["Dill", "Seeds", "Pungent, tangy flavor for pickles and seafood.", "images/dill.png"],
  ["Star Anise", "Whole", "Beautiful star-shaped pod with deep liquorice flavor.", "images/star-anise.png"],
  ["Poppy Seed", "Seeds", "Nutty, tiny seeds for curries, gravies, and baking.", "images/poppy seed.png"],
  ["Juniper Berry", "Whole", "Piney, peppery berries for savory glazes.", "images/juniper berry.png"],

  ["Curry Leaf", "Herbs", "Aromatic fresh leaves essential for tempering.", "images/curry leaf.png"],
  ["Mint", "Herbs", "Refreshing, cool herb for chutneys and drinks.", "images/mint.png"],
  ["Parsley", "Herbs", "Clean, peppery herbal note for garnishing.", "images/parsley.png"],
  ["Basil", "Herbs", "Sweet, peppery herb for teas and pestos.", "images/basil.png"],
  ["Rosemary", "Herbs", "Pine-like, woody aromatic herb.", "images/rosemary.png"],
  ["Sage", "Herbs", "Earthy, savory herb with subtle pepper notes.", "images/sage.png"],
  ["Thyme", "Herbs", "Earthy, subtle clove-like herbal taste.", "images/thyme.png"],
  ["Oregano", "Herbs", "Pungent, warm herb for sauces and seasoning.", "images/oregano.png"],

  ["Kokam (Kokum)", "Specialty", "Tangy, sour dried fruit rind for cooling drinks and curries.", "images/kokum.png"],
  ["Pomegranate Seed", "Specialty", "Tangy, fruity dried seeds (Anardana) for chaats.", "images/pomegranate_seed.png"],
  ["Vanilla", "Specialty", "Rich, sweet aroma for desserts and baking.", "images/vanilla.png"],
  ["Saffron", "Specialty", "Exquisite, floral spice for rich rice dishes and sweets.", "images/saffron.png"]
];

// Food & Agricultural Products array: [Name, Category, Description, ImagePath]
var FOOD_PRODUCTS = [
  ["Basmati rice", "Grains", "Long-grain aromatic Indian rice, aged and graded for export.", "images/basmati-rice.jpg"],
  ["Non-basmati rice", "Grains", "Parboiled and raw varieties sorted for consistent grain length.", "images/non-basmati-rice.jpg"],
  ["Maize (corn)", "Grains", "Cleaned yellow maize kernels for food processing and feed.", "images/maize.jpg"],
  ["Pearl millet", "Grains", "Nutrient-rich bajra grains, cleaned and machine-sorted.", "images/pearl-millet.jpg"],
  ["Finger millet", "Grains", "Wholesome ragi grains with high natural fibre and calcium.", "images/finger-millet.jpg"],

  ["Chickpeas", "Pulses", "Kabuli and Desi varieties, size-graded and moisture-checked.", "images/chickpeas.jpg"],
  ["Mung beans (green gram)", "Pulses", "Whole green mung beans, cleaned and sorted for export.", "images/mung-beans.jpg"],
  ["Pigeon peas", "Pulses", "Whole and split toor pulses sourced from major Indian belts.", "images/pigeon-peas.jpg"],

  ["Groundnuts (peanuts)", "Oilseeds", "Bold and Java varieties, hand-picked and aflatoxin-tested.", "images/groundnuts.jpg"],

  ["Onion", "Fresh vegetable", "Firm red and pink Indian onions, cured and mesh-packed.", "images/onion.jpg"],
  ["Potato", "Fresh vegetable", "Table and processing-grade potatoes, graded by size.", "images/potato.jpg"],
  ["Green chilli", "Fresh vegetable", "Fresh, crisp G4 and local varieties packed for air and sea freight.", "images/green-chilli.jpg"],
  ["Okra", "Fresh vegetable", "Tender, export-grade ladyfinger harvested and cooled promptly.", "images/okra.jpg"],
  ["Garlic", "Fresh vegetable", "Pungent, firm white and pink bulbs sorted for shelf life.", "images/fresh-garlic.jpg"],

  ["Banana (Cavendish)", "Fresh fruit", "Export-grade green Cavendish bananas in ventilated cartons.", "images/banana.jpg"],
  ["Pomegranate", "Fresh fruit", "Bhagwa variety with deep red arils and sweet-tart flavour.", "images/pomegranate.jpg"],

  ["Walnuts", "Nuts", "Kashmiri in-shell walnuts and light halves, vacuum-packed.", "images/walnuts.jpg"],

  ["Gherkins (pickled cucumber)", "Processed", "Graded gherkins preserved in brine, vinegar or acetic acid.", "images/gherkins.jpg"],
  ["Mango pulp", "Processed", "Alphonso and Totapuri aseptic mango pulp for beverages and dairy.", "images/mango-pulp.jpg"],
  ["Frozen green peas", "Processed", "IQF tender green peas blanched and frozen to lock in sweetness.", "images/frozen-green-peas.jpg"]
];

document.addEventListener("DOMContentLoaded", function () {
  // Mobile slide-out drawer toggle & dropdown accordion
  var burger = document.querySelector(".burger");
  var navMenu = document.querySelector(".nav-menu");

  if (burger && navMenu) {
    var backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    document.body.appendChild(backdrop);

    var drawerTop = document.createElement("div");
    drawerTop.className = "drawer-top";
    drawerTop.innerHTML =
      '<span class="drawer-title">Menu</span>' +
      '<button type="button" class="drawer-close" aria-label="Close navigation">&times;</button>';
    navMenu.insertBefore(drawerTop, navMenu.firstChild);

    var closeBtn = drawerTop.querySelector(".drawer-close");

    function setDrawerState(open) {
      navMenu.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    burger.addEventListener("click", function () {
      var isOpen = !navMenu.classList.contains("open");
      setDrawerState(isOpen);
    });

    closeBtn.addEventListener("click", function () {
      setDrawerState(false);
    });

    backdrop.addEventListener("click", function () {
      setDrawerState(false);
    });

    // Mobile Dropdown Accordion Toggle
    var dropdownTrigger = navMenu.querySelector(".dropdown-trigger");
    var dropdownParent = navMenu.querySelector(".nav-item-dropdown");
    var dropdownMenu = navMenu.querySelector(".dropdown-menu");

    if (dropdownTrigger && dropdownMenu) {
      dropdownTrigger.addEventListener("click", function (e) {
        if (window.matchMedia("(max-width: 768px)").matches) {
          e.preventDefault();
          e.stopPropagation();
          var isOpen = !dropdownMenu.classList.contains("open");
          dropdownMenu.classList.toggle("open", isOpen);
          if (dropdownParent) {
            dropdownParent.classList.toggle("open", isOpen);
          }
          dropdownTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
      });
    }

    navMenu.querySelectorAll("a").forEach(function (link) {
      if (!link.classList.contains("dropdown-trigger")) {
        link.addEventListener("click", function () {
          setTimeout(function () {
            setDrawerState(false);
          }, 150);
        });
      }
    });
  }

  // Highlight current page navigation link
  var nav = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (a) {
    if (a.getAttribute("href") === nav) {
      a.classList.add("on");
      var parentDrop = a.closest(".nav-item-dropdown");
      if (parentDrop) {
        var trigger = parentDrop.querySelector(".dropdown-trigger");
        if (trigger) trigger.classList.add("on");
      }
    }
  });

  function formatTag(cat) {
    if (cat === "Whole") return "Whole, Ground";
    if (cat === "Ground") return "Ground, Whole";
    return cat;
  }

  // Generate HTML structure for an individual product/spice card (without description)
  function card(p) {
    var safeImg = encodeURI(p[3]);
    return '<div class="card spice-card" style="background-color: #162E21; background-image: linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.55)), url(\'' + safeImg + '\');">' +
             '<div class="card-content">' +
               '<h3>' + p[0] + '</h3>' +
               '<span class="tag">' + formatTag(p[1]) + '</span>' +
             '</div>' +
           '</div>';
  }

  // Render favorite/featured items on the homepage
  var f = document.getElementById("featured");
  if (f) {
    f.innerHTML = [
      card(P[0]),
      card(P[1]),
      card(P[3]),
      card(FOOD_PRODUCTS[0])
    ].join("");
  }

  // Render spices catalog with dynamic filter buttons (products.html)
  var g = document.getElementById("grid");
  if (g) {
    var show = function (t) {
      g.innerHTML = P.filter(function (p) { return t === "All" || p[1] === t; }).map(card).join("");
      document.querySelectorAll(".filters button").forEach(function (b) {
        b.classList.toggle("on", b.textContent === t);
      });
    };

    document.querySelectorAll(".filters button").forEach(function (b) {
      b.addEventListener("click", function () { show(b.textContent); });
    });

    show("All");
  }

  // Render food & agricultural products catalog with filter buttons (food-products.html)
  var fg = document.getElementById("food-grid");
  if (fg) {
    var showFood = function (t) {
      fg.innerHTML = FOOD_PRODUCTS.filter(function (p) { return t === "All" || p[1] === t; }).map(card).join("");
      document.querySelectorAll(".food-filters button").forEach(function (b) {
        b.classList.toggle("on", b.textContent === t);
      });
    };

    document.querySelectorAll(".food-filters button").forEach(function (b) {
      b.addEventListener("click", function () { showFood(b.textContent); });
    });

    showFood("All");
  }

  // WhatsApp quote/order form handler
  var s = document.getElementById("send");
  if (s) {
    s.addEventListener("click", function () {
      var v = function (id) {
        var el = document.getElementById(id);
        return (el && el.value.trim()) ? el.value.trim() : "-";
      };
      var m = "Hello, I want to request a quote / order products.\n" +
              "Company: " + v("company") + "\n" +
              "Country: " + v("country") + "\n" +
              "Email: " + v("email") + "\n" +
              "Product: " + v("spice") + "\n" +
              "Quantity: " + v("qty") + "\n" +
              "Note: " + v("note");
      window.open("https://wa.me/" + (/^\d{10,15}$/.test(PHONE) ? PHONE : "") + "?text=" + encodeURIComponent(m), "_blank", "noopener");
    });
  }

  // Automatically update copyright year in footers
  document.querySelectorAll(".yr").forEach(function (e) {
    e.textContent = new Date().getFullYear();
  });
});