
// 1st write a js with scrolY in wihich where i scroll i want that nav-item to be active state.
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
  let current = "home";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3.5) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


// click ing event for menu



const menuBtn = document.querySelector('.nav-logo');
const navMenu = document.getElementById('nav-menu');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

navMenu.style

// this is for display none of small nav menu

function toggleVisibilityOnResize() {
  const target = document.querySelector('#nav-menu'); // Change selector as needed
  if (!target) return;

  if (window.innerWidth > 600) {
    target.style.display = 'none';
  } else {
    target.style.display = '';
  }
}

// Initial check
toggleVisibilityOnResize();

// Re-check on window resize
window.addEventListener('resize', toggleVisibilityOnResize);




// this is logic
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      console.log(entry.targrt)
    }else{
      entry.target.classList.remove('show')
    }
  })
},{})

// this js started from to 
// breakpoint 56

const focusup = document.querySelectorAll('.focusUp');
focusup.forEach(el => observer.observe(el));


// this is for a class break point 126
const transUp =document.querySelectorAll('.slidea');

transUp.forEach(el => observer.observe(el));
// this is for b class break point 131
const transSide = document.querySelectorAll('.slideb');
transSide.forEach(el => observer.observe(el));


// this is js for break point 134
const Pop = document.querySelectorAll('.popout');
Pop.forEach(el => observer.observe(el));

// this is js for all book now button on service section
const slideup = document.querySelectorAll('.slideup');
slideup.forEach(el => observer.observe(el));

