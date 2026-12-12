// 爱意插件：节点体检。每天早上测一遍几个常用网站通不通、要多久。
// 注意：测的是“当前选中的节点”能不能打开这些站，不是逐个节点测。
var TARGETS = [
  { name: "谷歌", url: "https://www.google.com/generate_204" },
  { name: "YouTube", url: "https://www.youtube.com/generate_204" },
  { name: "ChatGPT", url: "https://chatgpt.com/" },
  { name: "GitHub", url: "https://github.com/" },
  { name: "百度", url: "https://www.baidu.com/" }
];
var UA = { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15" };
var results = [], i = 0;

function next() {
  if (i >= TARGETS.length) {
    var ok = results.filter(function (r) { return r.ok; }).length;
    var body = results.map(function (r) {
      return (r.ok ? "通 " : "不通 ") + r.name + (r.ok ? "（" + r.ms + "ms）" : "");
    }).join("\n");
    $notification.post("节点体检", ok + "/" + TARGETS.length + " 个站能打开", body);
    return $done();
  }
  var t = TARGETS[i++], start = Date.now();
  $httpClient.get({ url: t.url, headers: UA, timeout: 8000 }, function (err, resp) {
    var ms = Date.now() - start;
    var code = resp ? resp.status : 0;
    results.push({ name: t.name, ok: !err && code > 0 && code < 500, ms: ms });
    next();
  });
}
next();
