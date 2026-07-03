import style from "@/pages/guide/guidePage.module.scss";
import { useState } from "react";

function GuidePage() {
  const [activeGuide, setActiveGuide] = useState("what");
  const guides = [
    {
      title: "什麼是穿戴甲",
      id: "what",
      content:
        "穿戴甲，是一種能自由配戴與卸除的美甲。每一副甲片都會事先完成設計，只要搭配專用膠片或美甲膠，就能在短短幾分鐘內完成配戴，不需要花費長時間預約，也能依照不同場合自由更換風格。今天想簡約一點、明天想多一點閃耀，旅行、約會、婚禮，甚至只是平凡的一天，都能隨著心情替指尖換上不同的樣子。美甲，不一定要一直留在指甲上。而是能陪伴你，在每個想變得更喜歡自己的時刻。",
    },
    {
      title: "穿戴甲與凝膠的差異",
      id: "vsGel",
      content:
        "穿戴甲與凝膠美甲，都能讓指尖變得更精緻，只是陪伴生活的方式不太一樣。穿戴甲最大的特色，是能自由拆卸與更換。今天需要正式一點，明天想回到自然的樣子，都可以依照生活節奏做選擇，也因為不需要磨甲，對第一次接觸美甲的人來說更加容易開始。而凝膠美甲則是直接施作在真甲上，維持時間較長，需要由美甲師協助卸除，適合希望長時間維持同一款造型的人。沒有哪一種比較好。 只有哪一種，更符合現在的生活。",
    },
    {
      title: "甲型與長度的介紹",
      id: "introShape",
      content:
        "每雙手都有自己的特色。選擇適合的甲型與長度，不只是好看，也能讓整體比例更加自然。短款自然俐落，適合日常工作、上課或第一次配戴。中長款修飾效果最明顯，也是最受歡迎的長度。長款更有存在感，適合重要場合或喜歡精緻造型的人。 至於甲型，圓方自然耐看； 方圓簡約俐落； 杏仁則能讓手指看起來更加修長柔和。不需要追求流行。 找到讓自己看了會微笑的樣子，就是最適合的選擇。",
    },
    {
      title: "如何挑選適合的尺寸",
      id: "size",
      content:
        " 尺寸，是穿戴甲舒適度最重要的一步。建議先測量每一根指甲最寬的位置，或使用尺寸測量片試戴，能得到最準確的結果。如果剛好介於兩個尺寸之間，通常建議選擇稍微小一點的尺寸。適合的甲片會自然貼合甲面，看起來就像原本的指甲一樣。如果不確定尺寸也沒關係。將測量結果提供給我們，我們會一起協助確認，希望收到作品時，你能安心地直接配戴。",
    },
    {
      title: "如何配戴穿戴甲",
      id: "wear",
      content:
        "配戴之前，先將雙手洗淨，並擦拭掉甲面的油脂。挑選好尺寸後，貼上專用果凍膠或美甲膠，再將甲片從指緣慢慢貼合，持續按壓約 30 秒，讓整片甲片穩穩固定。配戴完成後，建議一至兩小時內避免碰水，也避免立刻提重物或進行劇烈使用雙手的活動。多一點耐心，就能讓穿戴甲陪伴你更久一些。",
    },
    {
      title: "如何卸除穿戴甲",
      id: "remove",
      content:
        " 美麗值得被溫柔對待。 卸除時，請不要直接將甲片硬拔起。可以先將雙手浸泡於溫水約 10 至 15分鐘，等待膠材慢慢鬆動，再利用木棒從側邊輕輕推起甲片。卸除後，將殘留的膠清理乾淨，再擦上指緣油或護手霜，好好照顧真甲與指緣。每一次細心的保養，都是為了下一次更舒服地配戴。也希望每一副穿戴甲，都能陪伴你不只一次，而是很多次喜歡自己的時刻。",
    },
  ];
  const activeGuideData = guides.find((guide) => guide.id === activeGuide);
  return (
    <main>
      <section className={style.hero}>
        <div className={`container ${style.heroCopy}`}>
          <h1>日和指南</h1>
          <p>從認識、測量到配戴，一步步了解什麼是穿戴甲</p>
        </div>
      </section>
      <section className="container border border-primary-4 rounded bg-bg-2 d-flex flex-column gap-4 p-10 my-8">
        <section className="d-flex justify-content-center gap-4">
          {guides.map((guide) => (
            <button
              key={guide.id}
              className="btn btn-brand-filled fs-5 px-4"
              onClick={() => setActiveGuide(guide.id)}
            >
              {guide.title}
            </button>
          ))}
        </section>
        <section className="d-flex flex-column gap-5 p-4">
          <h3 className="fs-4 mt-4">{activeGuideData.title}</h3>
          <div className="fs-5 p-4">{activeGuideData.content}</div>
        </section>
      </section>
    </main>
  );
}

export default GuidePage;
