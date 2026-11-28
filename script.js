const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Otvoriť navigáciu" : "Zavrieť navigáciu",
    );
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Otvoriť navigáciu");
      navigation.classList.remove("is-open");
    }
  });
}

const downloadManualButton = document.querySelector("#download-manual");

if (downloadManualButton) {
  downloadManualButton.addEventListener("click", () => {
    const manualText = [
      "MANUÁL PRE HOSTÍ",
      "",
      "Vitajte v našom podcastovom štúdiu.",
      "",
      "Pred nahrávaním:",
      "- príchod 10–15 minút pred začiatkom",
      "- vypnite zvonenia a upozornenia",
      "- so sebou prineste poznámky a podklady",
      "",
      "Počas nahrávania:",
      "- hovorte prirodzene a držte sa jednotnej vzdialenosti od mikrofónu",
      "- pri poruche kontaktujte technika",
      "",
      "Po nahrávaní:",
      "- potvrďte spôsob prevzatia surových dát",
      "- pri výbere balíka s postprodukciou bude technik zasielať výsledok podľa dohody",
    ].join("\n");

    const manualBlob = new Blob([manualText], {
      type: "text/plain;charset=utf-8",
    });
    const downloadUrl = URL.createObjectURL(manualBlob);
    const downloadLink = document.createElement("a");

    downloadLink.href = downloadUrl;
    downloadLink.download = "manual-pre-hosti.txt";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
  });
}

const contactForm = document.querySelector("#contact-form");
const formConfirmation = document.querySelector("#form-confirmation");

if (contactForm && formConfirmation) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formConfirmation.textContent =
      "Ďakujeme. Vaša správa bola prijatá a ozveme sa vám.";
    contactForm.reset();
  });
}
