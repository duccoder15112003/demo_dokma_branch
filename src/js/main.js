import { initMobileMenu } from "./modules/menu.js";
import { initChipFilters } from "./modules/filter.js";
import { initDistributorTable } from "./modules/distributor-table.js";
import { initProductGallery } from "./modules/gallery.js";
import { initLightbox } from "./modules/lightbox.js";
import { initContactForm } from "./modules/contact-form.js";

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initChipFilters();
  initDistributorTable();
  initProductGallery();
  initLightbox();
  initContactForm();
});
