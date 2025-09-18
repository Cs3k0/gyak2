import pages from './page.json';

document.addEventListener('DOMContentLoaded', () => {
  const contentDiv = document.getElementById('content') as HTMLDivElement;
  const titleElement = document.getElementById('ti') as HTMLHeadingElement;
  const buttonPrev = document.getElementById('prev') as HTMLButtonElement;
  const buttonNext = document.getElementById('next') as HTMLButtonElement;

  const hashes = ['#/', '#/about', '#/ordering'];

  function renderPage(hash: string) {

    const currentIndex = hashes.indexOf(hash);
    const page = pages[currentIndex >= 0 ? currentIndex : 0];


    contentDiv.innerHTML = page.content;
    titleElement.innerText = page.title;
    document.title = `${page.title} | SuperCompany Ltd.`; 


    buttonPrev.hidden = currentIndex <= 0;
    buttonNext.hidden = currentIndex >= hashes.length - 1;
  }
  


  buttonPrev.addEventListener('click', () => {
    const currentIndex = hashes.indexOf(window.location.hash || '#/');
    if (currentIndex > 0) {
      window.location.hash = hashes[currentIndex - 1];
    }
  });

  buttonNext.addEventListener('click', () => {
    const currentIndex = hashes.indexOf(window.location.hash || '#/');
    if (currentIndex < hashes.length - 1) {
      window.location.hash = hashes[currentIndex + 1];
    }
  });


  window.addEventListener('hashchange', () => {
    renderPage(window.location.hash);
  });


  renderPage(window.location.hash || '#/');
});
