
// Basic interaction for the static demo site
function submitForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const amount = document.getElementById('amount').value.trim();
  const message = document.getElementById('message').value.trim();
  const result = document.getElementById('formResult');
  result.innerText = 'Preview: sending inquiry...';
  // For local demo we just show the summary. When deployed, replace this with an API or email endpoint.
  setTimeout(()=>{
    result.innerHTML = '<strong>Preview sent</strong><p>Thank you, ' + escapeHtml(name) + '. We received your inquiry for PGK ' + escapeHtml(amount) + '. We will contact you at ' + escapeHtml(phone) + '.</p>';
    // clear form
    document.querySelector('form').reset();
  },900);
}

function escapeHtml(text){return text.replace(/[&<>"']/g, function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];});}

// Smooth scroll for anchor links
document.addEventListener('click', function(e){
  if(e.target.matches('a[href^="#"]')){
    const href = e.target.getAttribute('href');
    const el = document.querySelector(href);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
  }
});
