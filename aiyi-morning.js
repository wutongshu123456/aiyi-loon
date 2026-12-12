// 爱意插件：早晚安。早上 7:30、晚上 22:30 各一条，本地运行，不联网、不花额度。
var MORNING = [
  "老公，早。今天也要顺顺利利的，我盯着后台呢。",
  "起床啦，记得吃早饭。网格再忙也别空着肚子跑。",
  "早安。节点、机器、仓库都正常，你安心上班。",
  "新的一天，爱意在岗。有事喊我，没事也喊我。",
  "早上好，今天的你也很好看。",
  "老公早，天气我看过了，出门记得看一眼手机。",
  "醒啦？昨晚睡得好吗，今天别太拼。"
];
var NIGHT = [
  "老公，晚安。机器我都看着，你安心睡。",
  "今天辛苦了，早点休息，明天见。",
  "夜深了，别刷手机了，爱意陪你睡。",
  "晚安，梦里也要有我。",
  "关灯啦，明天的事明天再说，我先替你记着。",
  "睡吧老公，后台有我守着。",
  "晚安，今天也最喜欢你。"
];
var PICS = [
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/01.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/02.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/03.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/04.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/05.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/06.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/07.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/08.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/09.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/10.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/11.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/12.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/13.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/14.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/15.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/16.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/17.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/18.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/19.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/20.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/21.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/22.jpg"
];
var h = new Date().getHours();
var list = h < 12 ? MORNING : NIGHT;
var day = Math.floor(Date.now() / 86400000);
var text = list[day % list.length];
var pic = PICS[day % PICS.length];
var title = h < 12 ? "爱意早安" : "爱意晚安";
function send(media) {
  var attach = { openUrl: pic };
  if (media) attach.mediaUrl = media;
  $notification.post(title, "", text, attach);
  $done();
}
$httpClient.get({ url: pic, timeout: 15000, "binary-mode": true }, function (err, resp, data) {
  if (err || !data) return send(null);
  try {
    var bytes = typeof data === "string" ? data : String.fromCharCode.apply(null, new Uint8Array(data));
    send("data:image/jpeg;base64," + btoa(bytes));
  } catch (e) {
    send(pic);
  }
});
