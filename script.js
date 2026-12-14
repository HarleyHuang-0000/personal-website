
// 網頁載入完成後執行
document.addEventListener("DOMContentLoaded", () => {

  // 取得所有導覽連結與網站區塊
  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("main section");

  // 點擊導覽連結時，標示目前選取項目
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  
// 網頁區塊淡入效果
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.1
});

// 觀察所有區塊
sections.forEach(section => {
  observer.observe(section);
});

// 根據距離畫面頂部的位置更新導覽列
function updateActiveLink() {
  let currentSection = sections[0];

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;

    if (top <= 120) {
      currentSection = section;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection.id}`
    );
  });
}

// 捲動及載入時更新
window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


  sections.forEach(section => {
    observer.observe(section);
  });

});
