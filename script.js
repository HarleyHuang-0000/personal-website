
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

  sections.forEach(section => {
    observer.observe(section);
  });

});
