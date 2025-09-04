
document.querySelectorAll('.item1').forEach(item => {
  const select = item.querySelector('select');
  const priceDisplay = item.querySelector('#price');

  // Set initial price
  priceDisplay.textContent = `Price: ₹${select.value}`;

  // Update price on change
  select.addEventListener('change', () => {
    priceDisplay.textContent = `Price: ₹${select.value}`;
  });
});
document.getElementById('get-now-btn').addEventListener('click', function () {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('get-now-about').addEventListener('click', function () {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});
