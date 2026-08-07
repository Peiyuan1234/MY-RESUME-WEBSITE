// D.jsx 导航组件，黑色背景，4个导航项
import "./Directory.css";
export default function Directory() {

// 滚动到指定id，偏移64px避开fixed导航栏
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = el.offsetTop; // 减去导航高度
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth" // 平滑滚动
      });
    }
  };

  return (
    <div className="nav-fixed">
      <div className="nav-brand">MY Resume</div>
      <div className="nav-menu">
        <div className="nav-item" onClick={() => scrollToSection("Hero_Postion")}>Top</div>
        <div className="nav-item" onClick={() => scrollToSection("About_Postion")}>Experience</div>
        <div className="nav-item" onClick={() => scrollToSection("Projects_Postion")}>Portfolio</div>
        <div className="nav-item" onClick={() => scrollToSection("Skills_Postion")}>About Me</div>
        <div className="nav-item" onClick={() => scrollToSection("Contact_Postion")}>Contact Me</div>
      </div>
    </div>
  )
}
