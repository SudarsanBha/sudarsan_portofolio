<script>
  // Simple client-side validation and demo submit handler
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const toggle = document.getElementById('togglePass');

  toggle.addEventListener('click', ()=>{
    const shown = password.type === 'text';
    password.type = shown ? 'password' : 'text';
    toggle.setAttribute('aria-label', shown ? 'Show password' : 'Hide password');
  });

  function validateEmail() {
    emailError.textContent = '';
    if (!email.value) { emailError.textContent = 'Email is required.'; return false }
    // basic pattern check
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email.value)) { emailError.textContent = 'Please enter a valid email.'; return false }
    return true;
  }
  function validatePassword(){
    passwordError.textContent = '';
    if (!password.value){ passwordError.textContent = 'Password is required.'; return false }
    if (password.value.length < 8){ passwordError.textContent = 'Password must be at least 8 characters.'; return false }
    return true;
  }

  email.addEventListener('input', validateEmail);
  password.addEventListener('input', validatePassword);

  form.addEventListener('submit', (e)=>{
    e.preventDefault(); // demo only
    const ok = validateEmail() & validatePassword();
    if (!ok) return;

    // demo behaviour: show a friendly message
    alert('Demo sign-in successful — this is a client-side demo. Replace with real server integration.');

    // Example: to actually send to a server, replace above with fetch POST, e.g.:
    /*
    fetch('/api/login', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({email: email.value, password: password.value, remember: document.getElementById('remember').checked})
    }).then(r=>{ ... })
    */
  });
</script>
