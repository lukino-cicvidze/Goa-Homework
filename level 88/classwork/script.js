let isAnnual = true;

function changePlan() {
  const planName = document.getElementById("plan-name");
  const planPrice = document.getElementById("plan-price");

  if (isAnnual) {
    planName.textContent = "Monthly Plan";
    planPrice.textContent = "$5.99 / month";
  } else {
    planName.textContent = "Annual Plan";
    planPrice.textContent = "$59.99 / year";
  }

  isAnnual = !isAnnual;
}
