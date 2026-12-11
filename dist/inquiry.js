const controls = document.querySelector("#inquiry-controls");
const productChoice = document.querySelector("#product-choice");
const message = document.querySelector("#inquiry-message");
const copyButton = document.querySelector("#copy-inquiry");
const status = document.querySelector("#copy-status");

function updateMessage() {
  const product = productChoice.selectedOptions[0].textContent;
  message.value = `Hi Kode & Kandles! I’m interested in the ${product}. Could you share the purchase and setup details?`;
  status.textContent = "";
}

productChoice.addEventListener("change", updateMessage);
document.querySelectorAll("[data-product]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    productChoice.value = link.dataset.product;
    updateMessage();
    productChoice.focus({ preventScroll: true });
  });
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "Copied. Paste it into your reply.";
  } catch {
    message.focus();
    message.select();
    status.textContent = "Message selected. Use your device’s copy command.";
  }
});

updateMessage();
controls.hidden = false;
