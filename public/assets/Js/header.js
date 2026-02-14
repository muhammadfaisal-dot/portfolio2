document.addEventListener("DOMContentLoaded", () => {
  const logoHref = "/";
  const headerHTML = `
    <header class="fixed top-8 left-0 right-0 z-50 flex justify-center px-2">
       <nav class="glass-nav flex items-center justify-between px-6 w-full max-w-md rounded-xl">
            <div class="text-3xl font-black italic pt-2"><a href="${logoHref}"><img src="assets/img/faisal-logo.svg" alt="Faisal Logo"></a></div>
            <ul class="flex space-x-5 text-[12px] font-bold uppercase tracking-[0.2em] text-gray-400">
                <li class="hover:text-white cursor-pointer transition-colors"><a href="/resume">Resume</a></li>
                <li class="hover:text-white cursor-pointer transition-colors"><a href="/projects">Work</a></li>
                <li class="hover:text-white cursor-pointer transition-colors"><a href="/about">Casefile</a></li>
            </ul>
            <a href="/contact" class="bg-white text-[#0092FD] px-3 py-2.5 text-[12px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 hover:bg-white hover:shadow-[0_0_18px_4px_rgba(1,91,183,0.55)] active:scale-95">Let's Talk</a>
        </nav>
    </header>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
});

document.addEventListener("contextmenu", (e) => e.preventDefault());

document.onkeydown = function (e) {
  if (e.ctrlKey && [67, 85, 83, 73].includes(e.keyCode)) return false;
};
