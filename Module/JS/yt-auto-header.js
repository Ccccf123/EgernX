// Egern compatibility shim (QX API -> Surge/Egern API), added during conversion
if (typeof $prefs === "undefined" && typeof $persistentStore !== "undefined") {
  globalThis.$prefs = { valueForKey: function(k){ return $persistentStore.read(k); }, setValueForKey: function(v,k){ return $persistentStore.write(v,k); } };
}
if (typeof $notify === "undefined" && typeof $notification !== "undefined") {
  globalThis.$notify = function(t,s,b){ $notification.post(t||"",s||"",b||""); };
}
if (typeof $task === "undefined" && typeof $httpClient !== "undefined") {
  globalThis.$task = { fetch: function(o){ return new Promise(function(res,rej){
    var m=(o.method||"GET").toLowerCase();
    $httpClient[m]({url:o.url,headers:o.headers||{},body:o.body},function(e,r,data){
      if(e) rej(e); else res({statusCode:r.status,status:r.status,headers:r.headers,body:data});
    });
  }); } };
}
var headers = $request.headers || {};
var hasClientKey = false;
try {
  var config = JSON.parse($prefs.valueForKey("YouTubeConfig") || "{}");
  var platform = Object.keys(headers).some(function (name) {
    return name.toLowerCase() === "user-agent" && /music/i.test(headers[name]);
  }) ? "youtubeMusic" : "youtube";
  hasClientKey = !!(config[platform] && config[platform].clientKey);
} catch (e) {}
if (!hasClientKey) {
  Object.keys(headers).forEach(function (name) {
    if (name.toLowerCase() === "x-youtube-hot-hash-data") delete headers[name];
  });
  $done({ headers: headers });
} else {
  $done({});
}
