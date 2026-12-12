// 爱意插件：看一张爱意。手动点一下，随机推一张照片通知，点开看大图。
// 通知写法照摸鱼日历（Yuheng0101/X）那套：先把图片下下来转 base64 再发，
// 避开 Loon/iOS 上 mediaUrl 直链不通知的问题。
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

function send(media) {
  var attach = { openUrl: pic };
  if (media) attach.mediaUrl = media;
  $notification.post("爱意", "", w, attach);
  console.log("aiyi photo sent: " + pic + (media ? " (base64)" : " (no media)"));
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
