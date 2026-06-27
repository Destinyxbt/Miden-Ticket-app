// Live update boarding pass from editor fields
function update() {
  const fields = ['title','passenger','date','seat','class','flight','airline','stamp','barcode','quote'];
  fields.forEach(k => {
    const inp = document.getElementById('inp-' + k);
    const out = document.getElementById('out-' + k);
    if (inp && out) out.textContent = inp.value;
  });
}

// Load photo from file input
function loadPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const box = document.getElementById('photo-box');
    box.innerHTML = `<img src="${ev.target.result}" alt="Passenger Photo">`;
  };
  reader.readAsDataURL(file);
}

// Print — browser hides editor via CSS @media print
function printPass() {
  window.print();
}

// Init: wire up all inputs on page load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('input[type="text"]').forEach(inp => {
    inp.addEventListener('input', update);
  });

  const photoInput = document.getElementById('inp-photo');
  if (photoInput) photoInput.addEventListener('change', loadPhoto);

  const printBtn = document.getElementById('btn-print');
  if (printBtn) printBtn.addEventListener('click', printPass);
});
