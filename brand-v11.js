/* 沿線キャリア｜季節・時間帯・LINE相談の補助機能
   個人情報は保存しません。LINEへの送信は利用者自身が行います。 */
(() => {
  "use strict";
  function japanTime() {
    const parts = new Intl.DateTimeFormat("ja-JP", {timeZone:"Asia/Tokyo",month:"numeric",hour:"numeric",hourCycle:"h23"}).formatToParts(new Date());
    const value = type => Number(parts.find(p=>p.type===type)?.value);
    return {month:value("month"),hour:value("hour")};
  }
  function update() {
    const {month,hour} = japanTime();
    const season = month===1?"new-year":[3,4].includes(month)?"spring":[7,8].includes(month)?"summer":month===10?"autumn":month===12?"winter":"standard";
    document.documentElement.dataset.season=season;
    const message = hour>=5&&hour<11?"おはようございます。通勤中のご相談も歓迎です。":hour>=11&&hour<16?"お昼休みや、ちょっとした空き時間にもご相談ください。":hour>=16&&hour<23?"今日もお疲れさまでした。お仕事のこと、気軽にご相談ください。":"夜遅くても大丈夫。思い立ったときにご相談ください。";
    document.querySelectorAll("[data-brand-time]").forEach(el=>el.textContent=message);
  }
  function init() {
    update();
    document.querySelectorAll("[data-brand-consult]").forEach(box=>{
      const area=box.querySelector("[data-brand-message]");
      const panel=box.querySelector("[data-brand-panel]");
      const status=box.querySelector("[data-brand-status]");
      box.querySelectorAll("input[type=radio]").forEach(input=>input.addEventListener("change",()=>{
        area.value="沿線キャリアを見て連絡しました。"+input.value+"。今後の働き方について相談したいです。";
        panel.hidden=false;status.textContent="";
      }));
      box.querySelector("[data-brand-copy]").addEventListener("click",async()=>{
        try {await navigator.clipboard.writeText(area.value);status.textContent="コピーできました。LINEを開いて貼り付けてください。";}
        catch {area.focus();area.select();status.textContent="文章を選択しました。コピーしてLINEに貼り付けてください。";}
      });
    });
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)update();});
    setInterval(update,60000);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
