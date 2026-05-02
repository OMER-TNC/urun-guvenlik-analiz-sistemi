const container = document.getElementById("products");

const toggleBtn = document.getElementById("toggleTheme");

// kayıtlı tema varsa yükle
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// butona basınca değiştir
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    data.forEach(product => {

      const risk = calculateRisk(product);

      const div = document.createElement("div");
      div.classList.add("card");

      div.innerHTML = `
        <img src="${product.image}">
<h3>${product.title}</h3>
<p>Fiyat: ${product.price} TL</p>
<p class="${risk.class}">Risk: ${risk.text}</p>
<p class="reason">Sebep: ${risk.reasons.join(", ")}</p>
      `;

      container.appendChild(div);
    });
  });

function calculateRisk(product) {
  let score = 0;
  let reasons = [];

  if (product.price < 20) {
    score += 30;
    reasons.push("Fiyat çok düşük");
  }

  if (product.rating.rate < 3) {
    score += 40;
    reasons.push("Puan düşük");
  }

  let result = {};

  if (score < 30) {
    result.text = "Güvenli";
    result.class = "safe";
  } else if (score < 60) {
    result.text = "Şüpheli";
    result.class = "warning";
  } else {
    result.text = "Riskli";
    result.class = "danger";
  }

  result.reasons = reasons;

  return result;
}