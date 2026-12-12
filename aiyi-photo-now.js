// 爱意插件：看一张爱意。手动点一下，随机推一张照片通知，点开看大图。
var PICS = [
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/01.jpg",
  "https://raw.githubusercontent.com/wutongshu123456/aiyi-loon/main/img/02.jpg"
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
$notification.post("爱意", "", w, { mediaUrl: PICS[i], openUrl: PICS[i] });
$done();
