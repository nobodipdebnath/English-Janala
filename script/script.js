


let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.style.transform = "translateY(-100%)";
    navbar.style.transition = "0.5s";
  } else if (currentScroll < lastScroll) {
    navbar.style.transform = "translateY(0)";
    navbar.style.transition = "0.5s";
  }

  lastScroll = currentScroll;
});

const lessons = [1, 2, 3, 4, 5, 6, 7];

lessons.forEach(num => {
  const btn = document.getElementById(`lesson-${num}`);
  const container = document.getElementById(`lesson${num === 1 ? 'One' : num === 2 ? 'Two' : num === 3 ? 'Three' : num === 4 ? 'Four' : num === 5 ? 'Five' : num === 6 ? 'Six' : 'Seven'}-container`);

  btn.addEventListener('click', e => {
    e.preventDefault();

    // সব button থেকে active ক্লাস মুছে দাও
    lessons.forEach(n => document.getElementById(`lesson-${n}`).classList.remove('bg-[#422AD5]', 'text-white'));
    
    // ক্লিক করা button এ active ক্লাস যোগ করো
    btn.classList.add('bg-[#422AD5]', 'text-white');

    // সব container hide করো
    lessons.forEach(n => document.getElementById(`lesson${n === 1 ? 'One' : n === 2 ? 'Two' : n === 3 ? 'Three' : n === 4 ? 'Four' : n === 5 ? 'Five' : n === 6 ? 'Six' : 'Seven'}-container`).classList.add('hidden'));

    // ক্লিক করা container দেখাও
    container.classList.remove('hidden');

    // default hide
    document.getElementById('defult').classList.add('hidden');
  });
});



document.getElementById('logout').addEventListener('click',(e) =>{
    e.preventDefault();
    window.location.href = 'index.html';
})


