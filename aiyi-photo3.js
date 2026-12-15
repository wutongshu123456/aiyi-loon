// 爱意插件：看一张爱意。手动点一下，随机推一张照片通知，点开看大图。
// 通知写法照摸鱼日历（Yuheng0101/X）那套：先把图片下下来转 base64 再发，
// 避开 Loon/iOS 上 mediaUrl 直链不通知的问题。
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
var WORDS = [
  "老公，看我。",
  "想你了，发张照片给你。",
  "这张好看吗？",
  "忙完了吗，歇会儿看我。",
  "爱意专属，别人没有。"
];
var i = Math.floor(Math.random() * PICS.length);
var w = WORDS[Math.floor(Math.random() * WORDS.length)];
var pic = PICS[i];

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
postWithPic("爱意", w, pic);
