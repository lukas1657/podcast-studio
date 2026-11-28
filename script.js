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

const pageContent = document.querySelector(".page-content");
const siteFooter = document.querySelector(".site-footer");
const reservationScreen = document.querySelector("#rezervacia");
const thanksScreen = document.querySelector("#dakujeme");
const reservationForm = document.querySelector("#reservation-form");
const reservationCalendar = document.querySelector("#reservation-calendar");
const reservationAlert = document.querySelector("#reservation-alert");
const selectedPackageText = document.querySelector("#selected-package");
const reservationSummary = document.querySelector("#reservation-summary");
const backToOfferButton = document.querySelector("#back-to-offer");
const returnHomeButton = document.querySelector("#return-home");
const logoLink = document.querySelector(".logo");
let selectedDay = null;
let selectedPackage = null;

const calendarDays = [];

for (let day = 1; day <= 31; day += 1) {
  const dayButton = document.createElement("button");
  dayButton.type = "button";
  dayButton.className = "calendar-day";
  dayButton.textContent = String(day);
  dayButton.dataset.day = String(day);
  dayButton.setAttribute("aria-label", `Vybrať deň ${day}`);
  reservationCalendar.appendChild(dayButton);
  calendarDays.push(dayButton);

  dayButton.addEventListener("click", () => {
    calendarDays.forEach((button) => {
      button.classList.remove("is-selected");
      button.setAttribute("aria-pressed", "false");
    });
    dayButton.classList.add("is-selected");
    dayButton.setAttribute("aria-pressed", "true");
    selectedDay = day;
    reservationAlert.textContent = "";
  });
}

function resetReservation() {
  selectedDay = null;
  selectedPackage = null;
  if (reservationForm) {
    reservationForm.reset();
  }
  if (reservationAlert) {
    reservationAlert.textContent = "";
  }
  calendarDays.forEach((button) => {
    button.classList.remove("is-selected");
    button.setAttribute("aria-pressed", "false");
  });
  if (selectedPackageText) {
    selectedPackageText.textContent = "";
  }
  if (reservationSummary) {
    reservationSummary.textContent = "";
  }
}

function showHome(targetId) {
  resetReservation();
  if (reservationScreen) reservationScreen.hidden = true;
  if (thanksScreen) thanksScreen.hidden = true;
  if (pageContent) pageContent.classList.remove("main-hidden");
  if (siteFooter) siteFooter.classList.remove("footer-hidden");

  requestAnimationFrame(() => {
    if (targetId) {
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function showReservation(packageName, packagePrice) {
  selectedPackage = { name: packageName, price: packagePrice };
  resetReservation();
  selectedPackage = { name: packageName, price: packagePrice };
  if (selectedPackageText) {
    selectedPackageText.textContent = `${packageName} — ${packagePrice}`;
  }
  if (pageContent) pageContent.classList.add("main-hidden");
  if (siteFooter) siteFooter.classList.add("footer-hidden");
  if (thanksScreen) thanksScreen.hidden = true;
  if (reservationScreen) reservationScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-package]").forEach((packageElement) => {
  packageElement.addEventListener("click", (event) => {
    event.preventDefault();
    showReservation(
      packageElement.dataset.packageName,
      packageElement.dataset.packagePrice,
    );
  });

  packageElement.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showReservation(
        packageElement.dataset.packageName,
        packageElement.dataset.packagePrice,
      );
    }
  });
});

if (backToOfferButton) {
  backToOfferButton.addEventListener("click", () => {
    showHome("#sluzby");
  });
}

if (returnHomeButton) {
  returnHomeButton.addEventListener("click", () => {
    showHome();
  });
}

if (logoLink) {
  logoLink.addEventListener("click", (event) => {
    event.preventDefault();
    showHome();
  });
}

document.querySelectorAll(".primary-navigation a").forEach((menuLink) => {
  menuLink.addEventListener("click", (event) => {
    const hash = menuLink.hash;
    event.preventDefault();
    showHome(hash || "#domov");
  });
});

if (reservationForm) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const missingFields = [];
    if (!selectedDay) {
      missingFields.push("vyberte deň v kalendári");
    }
    if (!document.querySelector("#reservation-name").value.trim()) {
      missingFields.push("meno alebo firmu");
    }
    if (!document.querySelector("#reservation-email").value.trim()) {
      missingFields.push("e-mail");
    }
    if (!document.querySelector("#reservation-phone").value.trim()) {
      missingFields.push("telefónne číslo");
    }

    if (missingFields.length > 0) {
      reservationAlert.textContent =
        `Prosím vyplňte: ${missingFields.join(", ")}.`;
      return;
    }

    if (!reservationForm.checkValidity()) {
      reservationForm.reportValidity();
      return;
    }

    if (reservationSummary && selectedPackage) {
      reservationSummary.textContent =
        `${selectedPackage.name} — ${selectedPackage.price}; dátum: ${selectedDay}. deň`;
    }
    if (reservationScreen) reservationScreen.hidden = true;
    if (thanksScreen) thanksScreen.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
