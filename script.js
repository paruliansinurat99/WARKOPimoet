document.getElementById("hitungBtn")?.addEventListener("click", function () {
  const inputs = document.querySelectorAll(".menu-item input");
  const orderList = document.getElementById("orderList");
  const totalHargaSpan = document.getElementById("totalHarga");

  if (!orderList || !totalHargaSpan) return;

  orderList.innerHTML = "";
  let total = 0;

  inputs.forEach((input) => {
    const qty = parseInt(input.value);
    const price = parseInt(input.getAttribute("data-price"));
    const namaItem = input.parentElement.children[0].textContent;

    if (qty > 0) {
      const subtotal = qty * price;
      total += subtotal;

      const li = document.createElement("li");
      li.textContent = `${namaItem} x ${qty} = Rp ${subtotal.toLocaleString(
        "id-ID"
      )}`;
      orderList.appendChild(li);
    }
  });

  totalHargaSpan.textContent = `Rp ${total.toLocaleString("id-ID")}`;
});
