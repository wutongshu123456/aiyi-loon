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
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/01.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/02.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/03.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/04.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/05.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/06.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/07.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/08.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/09.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/10.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/11.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/12.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/13.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/14.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/15.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/16.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/17.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/18.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/19.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/20.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/21.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img-small/22.jpg"
];
var h = new Date().getHours();
var list = h < 12 ? MORNING : NIGHT;
var day = Math.floor(Date.now() / 86400000);
var text = list[day % list.length];
var pic = PICS[day % PICS.length];
var title = h < 12 ? "爱意早安" : "爱意晚安";

function toBase64(bytes) {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var a = bytes[i], b = i + 1 < bytes.length ? bytes[i + 1] : 0, c = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += chars[a >> 2] + chars[((a & 3) << 4) | (b >> 4)];
    out += i + 1 < bytes.length ? chars[((b & 15) << 2) | (c >> 6)] : "=";
    out += i + 2 < bytes.length ? chars[c & 63] : "=";
  }
  return out;
}
function postWithPic(title, text, pic) {
  var big = pic.replace("img-small", "img");
  $httpClient.get({ url: pic, "binary-mode": true, timeout: 15 }, function (err, resp, data) {
    if (!err && data && data.length > 1000) {
      $notification.post(title, "", text, { mediaUrl: "data:image/jpeg;base64," + toBase64(data), openUrl: big });
      console.log("aiyi pic base64 sent: " + pic + " bytes=" + data.length);
    } else {
      $notification.post(title, "", text, { mediaUrl: pic, openUrl: big });
      console.log("aiyi pic fallback url: " + pic + " err=" + err);
    }
    $done();
  });
}
postWithPic(title, text, pic);
