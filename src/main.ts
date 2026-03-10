import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <section class="top-section">
   <h1>Helo! My Name is Tatiana Parras</h1>
   <p>I am an aspiring fullstack Developer in Panama. I mainly use React and 
   
   Typescript. Have some experience with rest apis, and express.js. Have used supabase in some projects.
    but I am open to learning and improving in whatever I can.
  </section>

  <section class="second-section">
    <h2>Some of my Projects</h2>
    <div class="second-section__div-project">
      <h2>Color Pair Generator</h2>
      <img src="src/assets/ColorPair.png" alt="picture of color pair site" />
      <p>It is a website I developed for programmers to help make the 
      progress of finding color schemes for their websites easier while
      following the WCAG guidelines. In it you pick a color, and the 
      website will generate the colors that have a contrast ratio above 3 
      with the color selected. If they want more they can press a 
      button to get 50 more and so on.  The resulting colors are 
      saved in a database made in supabase. 
      The idea being that the more it is used the better
        and faster it becomes at generating contrasting colors.   
        A user can make an account to save their favorite color pairs. User data is then saved in supabase.
      </p>


    </div>
     <div class="second-section__div-project">
      <h2>Color Pair Generator</h2>
      <img src="src/assets/ColorPair.png" alt="picture of color pair site" />
      <p>It is a website I developed for programmers to help make the 
      progress of finding color schemes for their websites easier while
      following the WCAG guidelines. In it you pick a color, and the 
      website will generate the colors that have a contrast ratio above 3 
      with the color selected. If they want more they can press a 
      button to get 50 more and so on.  The resulting colors are 
      saved in a database made in supabase. 
      The idea being that the more it is used the better
        and faster it becomes at generating contrasting colors.   
        A user can make an account to save their favorite color pairs. User data is then saved in supabase.
      </p>


    </div>


  </section>
`
const header = document.querySelector(".header") as HTMLElement
const hero = document.querySelector(".top-section") as HTMLElement

window.addEventListener("scroll", () => {

  const heroBottom = hero.getBoundingClientRect().bottom

  if (heroBottom <= 10) {
    header.classList.add("header--scrolled")
  } else {
    header.classList.remove("header--scrolled")
  }

})

const headerButton = document.getElementById("header__btn-id") as HTMLElement
const navSection = document.querySelector(".header__nav") as HTMLElement
const closeTabButton = document.getElementById("header__close-tab-btn") as HTMLElement
headerButton.addEventListener("click",()=>{
  console.log("button clicked")
  navSection.classList.add("header__nav--sidebar-mode")
})
closeTabButton.addEventListener("click",()=>{
  navSection.classList.remove("header__nav--sidebar-mode")
})
