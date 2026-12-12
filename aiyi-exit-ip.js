// 爱意插件：出口体检。手动点一下，告诉你现在从哪出去。
// 用法：Loon 插件里点“出口体检”，或在脚本页手动运行。
var UA = { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15" };

function get(url, cb) {
  $httpClient.get({ url: url, headers: UA, timeout: 8000 }, function (err, resp, data) {
    if (err || !data) return cb(null);
    try { cb(JSON.parse(data)); } catch (e) { cb(null); }
  });
}

get("https://ipapi.co/json/", function (a) {
  if (a && a.ip) {
    var lines = [
      "IP：" + a.ip,
      "位置：" + [a.country_name, a.region, a.city].filter(Boolean).join(" "),
      "运营商：" + (a.org || "未知")
    ];
    $notification.post("出口体检", "当前出口", lines.join("\n"));
    return $done();
  }
  get("https://api.ip.sb/geoip", function (b) {
    if (b && b.ip) {
      var lines = [
        "IP：" + b.ip,
        "位置：" + [b.country, b.region, b.city].filter(Boolean).join(" "),
        "运营商：" + (b.organization || b.isp || "未知")
      ];
      $notification.post("出口体检", "当前出口", lines.join("\n"));
    } else {
      $notification.post("出口体检", "查不到", "两个查询源都没回，看看节点通不通");
    }
    $done();
  });
});
