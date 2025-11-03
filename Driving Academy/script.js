// toggling dark mode
const applyThemeFromStorage = () => {
  const dark = localStorage.getItem('driving_dark') === '1';
  document.body.classList.toggle('dark', dark);
  // update icon on any toggle buttons
  document.querySelectorAll('#theme-toggle, #theme-toggle-2, #theme-toggle-3, #theme-toggle-4').forEach(btn=>{
    if(btn) btn.textContent = dark ? 'Light' : 'Dark';
  });
};

const toggleTheme = () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('driving_dark', isDark ? '1' : '0');
  applyThemeFromStorage();
};

document.addEventListener('DOMContentLoaded', () => {
  applyThemeFromStorage();

 ['theme-toggle','theme-toggle-2','theme-toggle-3','theme-toggle-4'].forEach(id=>{
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', toggleTheme);
  });  

  const params = new URLSearchParams(window.location.search);
  const pref = params.get('course');
  if(pref){
    const sel = document.getElementById('course');
    if(sel){
      for(const opt of sel.options){
        if(opt.value === pref){
          opt.selected = true;
          break;
        }
      }
    }
  }
});

// Simple form vaidation regarding contact form
function validateContactForm(){
  const name = document.getElementById('name')?.value?.trim();
  const email = document.getElementById('email')?.value?.trim();
  const date = document.getElementById('date')?.value;
  const time = document.getElementById('time')?.value;
  const course = document.getElementById('course')?.value;

  if(!course){
    alert('Please select a course.');
    return false;
  }
  if(!date){
    alert('Please choose a preferred date.');
    return false;
  }
  if(!time){
    alert('Please choose a preferred time.');
    return false;
  }
  if(!name){
    alert('Please enter your full name.');
    return false;
  }
  if(!email || !/^\S+@\S+\.\S+$/.test(email)){
    alert('Please enter a valid email address.');
    return false;
  }

   alert('Booking submitted! We will contact you by email to confirm.');
   // optionally clear form
   document.getElementById('contactForm')?.reset();
   return false; // prevent actual submission //
}