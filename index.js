document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".add-to-cart");
  const cartCount = document.getElementById("cart-count");
  let count = 0;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      count++;
      cartCount.textContent = count;
      button.innerHTML = '<i class="fas fa-check"></i> Added';
      button.classList.add("btn-success");
      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
        button.classList.remove("btn-success");
      }, 1500);
    });
  });
});
