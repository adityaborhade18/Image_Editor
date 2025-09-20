
const swiper = new Swiper('.swiper-container', {
  loop: true,
  allowTouchMove: false,
  navigation: {
    nextEl: '.custom-next',
    prevEl: '.custom-prev',
  },
});

let selectedText = null;
let isDragging = false;
let offsetX = 0;
let offsetY = 0;


document.addEventListener("click", (e) => {
  if (e.target.classList.contains("text-block")) {
    selectedText = e.target;
    document.querySelectorAll(".text-block").forEach(t => {
      t.style.outline = t === selectedText ? "2px dashed yellow" : "none";
    });
  }
});


document.addEventListener("mousedown", (e) => {
  if (!e.target.classList.contains("text-block")) return;
  const sel = window.getSelection();
  if (!sel.isCollapsed) return;

  isDragging = true;
  selectedText = e.target;
  offsetX = e.clientX - selectedText.getBoundingClientRect().left;
  offsetY = e.clientY - selectedText.getBoundingClientRect().top;

  function dragMove(ev) {
    if (!isDragging) return;

    const imageRect = selectedText.parentElement.getBoundingClientRect();
    let newX = ev.clientX - offsetX - imageRect.left;
    let newY = ev.clientY - offsetY - imageRect.top;

    newX = Math.max(0, Math.min(newX, imageRect.width - selectedText.offsetWidth));
    newY = Math.max(0, Math.min(newY, imageRect.height - selectedText.offsetHeight));

    selectedText.style.left = newX + "px";
    selectedText.style.top = newY + "px";
  }

  function dragEnd() {
    isDragging = false;
    document.removeEventListener("mousemove", dragMove);
    document.removeEventListener("mouseup", dragEnd);
  }

  document.addEventListener("mousemove", dragMove);
  document.addEventListener("mouseup", dragEnd);
});

function addText() {
  const slide = swiper.slides[swiper.activeIndex];
  const text = document.createElement("div");
  text.classList.add("text-block");
  text.contentEditable = true;
  text.innerText = "New Text";

  let existingTexts = Array.from(slide.querySelectorAll(".text-block"));
  let topPosition = 10;
  if (existingTexts.length) {
    const lastText = existingTexts[existingTexts.length - 1];
    topPosition = lastText.offsetTop + lastText.offsetHeight + 10;
    if (topPosition > slide.offsetHeight - 30) topPosition = 10;
  }

  text.style.top = topPosition + "px";
  text.style.left = "10px";

  slide.appendChild(text);
  selectedText = text;
  document.querySelectorAll(".text-block").forEach(t => {
    t.style.outline = t === selectedText ? "2px dashed yellow" : "none";
  });
}


function updateFont(font) {
  if (selectedText) document.execCommand("fontName", false, font);
}

function updateFontSize(size) {
  if (selectedText) {
    document.execCommand("fontSize", false, 7);
    selectedText.style.fontSize = size + "px";
  }
}

function updateColor(color) {
  if (selectedText) document.execCommand("foreColor", false, color);
}

function deleteText() {
  if (selectedText) {
    const sel = window.getSelection();
    if (sel.rangeCount > 0 && sel.focusNode && selectedText.contains(sel.focusNode)) {
      sel.deleteFromDocument();
    } else {
      selectedText.remove();
      selectedText = null;
    }
  }
}
