document.getElementById('login').addEventListener('click',(e) => {
  e.preventDefault();
  const inputEmail = document.getElementById('input-email').value;
  const inputPassword = document.getElementById('input-password').value;

  if(inputEmail === 'english@gmail.com' && inputPassword === '1234'){
    alert('😎 You are log in')
    window.location.href = 'home.html';
  } else{
    alert('email or password wrong please try again ! ')
  }
})


