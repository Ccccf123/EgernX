// Egern 适配层：原脚本来自 @ddgksf2013（墨鱼手记），逻辑未改动，仅把 $request/$response/$done 映射到 Egern ctx API。
export default async function (ctx) {
  const body = ctx.response ? await ctx.response.text() : "";
  let result;
  const $request = { url: ctx.request.url, method: ctx.request.method, headers: ctx.request.headers };
  const $response = { status: ctx.response ? ctx.response.status : 200, headers: ctx.response ? ctx.response.headers : {}, body };
  const $done = (r) => { result = r; };
  const $task = undefined;
  const $notify = () => {};
  try { (function ($request, $response, $done, $task, $notify) {
/***********************************************
> 应用名称：墨鱼自用amdc脚本
> 脚本作者：@ddgksf2013
> 微信账号：墨鱼手记
> 更新时间：2025-09-06
> 通知频道：https://t.me/ddgksf2021
> 特别提醒：如需转载请注明出处，谢谢合作！
***********************************************/



const version = 'V1.0.11';



var ua=$request.headers["User-Agent"]||$request.headers["user-agent"];/(AMap|Cainiao|%E9%97%B2%E9%B1%BC|%E9%A3%9E%E7%8C%AA%E6%97%85%E8%A1%8C|%E5%96%B5%E8%A1%97|%E5%A4%A9%E7%8C%AB|Alibaba|MovieApp|Hema4iPhone|Moon|DMPortal)/.test(ua)?$done({body:"ddgksf2013"}):$done({});

  })($request, $response, $done, $task, $notify); } catch (e) { return; }
  if (result && typeof result.body !== "undefined") return { body: result.body };
  if (result && result.response && typeof result.response.body !== "undefined") return { body: result.response.body };
}
