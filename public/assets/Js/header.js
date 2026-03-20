document.addEventListener("DOMContentLoaded", () => {
  // Inject minimal CSS so the standalone (non-React) pages match the React navbar.
  if (!document.getElementById("nav-glass-style")) {
    const style = document.createElement("style")
    style.id = "nav-glass-style"
    style.textContent = `
      .box {
        position: relative;
        width: 660px;
        height: 76px;
        margin: 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        max-width: 100%;
      }
      .box .rectangle {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 100%;
        background-color: rgba(255, 255, 255, 0.03);
        border-radius: 15.02px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 0;
        backdrop-filter: blur(11.0px) brightness(108.0%) saturate(105.0%) hue-rotate(3.0deg);
        -webkit-backdrop-filter: blur(11.0px) brightness(108.0%) saturate(105.0%) hue-rotate(3.0deg);
        box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.32), inset -1px 0 7px rgba(0, 0, 0, 0.04), 0 4px 30px rgba(0, 0, 0, 0.5);
        isolation: isolate;
        overflow: hidden;
      }
      .box .rectangle::before {
        content: "";
        position: absolute;
        inset: 0;
        padding: 0.3px;
        border-radius: 15.02px;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.08) 100%);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        z-index: 0;
        pointer-events: none;
      }
      .box .rectangle > * { position: relative; z-index: 2; }
      @supports not (backdrop-filter: blur(11px)) {
        .box .rectangle { background-color: rgba(15, 15, 15, 0.95); }
      }

      /* Deterministic navbar typography/sizing for injected markup */
      .nav-links {
        display: flex;
        gap: 20px; /* matches Tailwind space-x-5 */
        align-items: center;
        margin: 0;
        padding: 0;
        text-transform: uppercase;
        font-weight: 700;
        font-size: 12px;
        letter-spacing: 0.2em;
      }
      .nav-links a {
        color: #ffffff;
        text-decoration: none;
      }

      .nav-logo {
        width: 66px;
        height: 68px;
        display: block;
        object-fit: contain;
      }

      .nav-lets {
        width: 103px;
        height: 42px;
        display: block;
      }

      .nav-lets-btn {
        padding: 0;
        border-radius: 0.5rem; /* rounded-lg */
        margin-right: 0;
        transition: box-shadow 300ms ease, transform 300ms ease;
      }
      .nav-lets-btn:hover {
        box-shadow: 0 0 18px 4px rgba(1, 91, 183, 0.55);
      }
      .nav-lets-btn:active {
        transform: scale(0.95);
      }
    `
    document.head.appendChild(style)
  }

  const headerHTML = `
    <header class="fixed top-8 left-0 right-0 z-50 flex justify-center px-2">
      <div class="box">
        <nav class="rectangle flex items-center justify-between gap-4 px-1 h-full w-full">
          <div class="text-3xl font-black italic h-full flex items-center">
            <a href="/" class="flex items-center">
              <img src="assets/img/logo.svg" alt="Faisal Logo" class="nav-logo" />
            </a>
          </div>
          <ul class="nav-links">
            <li><a href="/resume">Resume</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/knowledge">Knowledge</a></li>
            <li><a href="/about">Casefile</a></li>
          </ul>
          <a href="/contact" class="nav-lets-btn" aria-label="Let's Talk">
            <img src="assets/img/lets_talk.svg" alt="Let's Talk" class="nav-lets" />
          </a>
        </nav>
      </div>
    </header>
  `

  document.body.insertAdjacentHTML("afterbegin", headerHTML)
})

document.addEventListener("contextmenu", (e) => e.preventDefault());

document.onkeydown = function (e) {
  if (e.ctrlKey && [67, 85, 83, 73].includes(e.keyCode)) return false;
};
