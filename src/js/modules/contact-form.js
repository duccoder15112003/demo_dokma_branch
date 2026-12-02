// Contact form validation, product query-string prefill, and POST /api/contact (Slide 24)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldError(form, name, message) {
  const input = form.querySelector(`[name="${name}"]`);
  const errorEl = form.querySelector(`[data-error-for="${name}"]`);
  if (input) {
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }
  if (errorEl) {
    errorEl.textContent = message || "";
  }
}

function validateField(form, name) {
  const input = form.querySelector(`[name="${name}"]`);
  if (!input) return true;
  const val = input.value.trim();

  if (name === "fullName" && val.length < 2) {
    setFieldError(form, name, "Vui lòng nhập họ và tên.");
    return false;
  }
  if (name === "country" && val.length < 2) {
    setFieldError(form, name, "Vui lòng nhập quốc gia.");
    return false;
  }
  if (name === "email" && !EMAIL_PATTERN.test(val)) {
    setFieldError(form, name, "Vui lòng nhập địa chỉ email hợp lệ.");
    return false;
  }
  if (name === "message" && val.length < 5) {
    setFieldError(form, name, "Vui lòng nhập lời nhắn (tối thiểu 5 ký tự).");
    return false;
  }

  setFieldError(form, name, "");
  return true;
}

export function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const submitBtn = form.querySelector("[data-submit-btn]");
  const statusEl = form.querySelector("[data-form-status]");
  const toast = document.querySelector("[data-contact-toast]");
  const messageInput = form.querySelector('[name="message"]');
  const topicSelect = form.querySelector('[name="topic"]');

  // Pre-fill product inquiry from ?san-pham=... (Slide 18 -> Slide 24)
  const params = new URLSearchParams(window.location.search);
  const productName = params.get("san-pham") || params.get("product");
  if (productName && messageInput && !messageInput.value.trim()) {
    messageInput.value = `Tôi muốn hỏi thêm thông tin về sản phẩm: ${productName}`;
    if (topicSelect) {
      const productOption = [...topicSelect.options].find((o) =>
        o.value.toLowerCase().includes("sản phẩm")
      );
      if (productOption) topicSelect.value = productOption.value;
    }
  }

  const requiredFields = ["fullName", "country", "email", "message"];
  requiredFields.forEach((name) => {
    const el = form.querySelector(`[name="${name}"]`);
    if (el) {
      el.addEventListener("blur", () => validateField(form, name));
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (statusEl) statusEl.textContent = "";

    const validResults = requiredFields.map((name) => validateField(form, name));
    if (validResults.includes(false)) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }

    const payload = {
      fullName: form.elements.fullName.value.trim(),
      company: form.elements.company.value.trim(),
      country: form.elements.country.value.trim(),
      email: form.elements.email.value.trim(),
      topic: form.elements.topic.value,
      message: form.elements.message.value.trim(),
      website: form.elements.website ? form.elements.website.value : "",
    };

    const defaultLabel = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi lời nhắn…";
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.errors && typeof result.errors === "object") {
          Object.entries(result.errors).forEach(([k, msg]) => setFieldError(form, k, String(msg)));
        } else if (statusEl) {
          statusEl.textContent = "Không thể gửi lời nhắn lúc này. Vui lòng thử lại sau.";
        }
        return;
      }

      form.reset();
      if (toast) {
        toast.classList.add("toast--visible");
        toast.focus();
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = "Lỗi kết nối máy chủ. Vui lòng thử lại hoặc nhắn qua Zalo/Email.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    }
  });
}
