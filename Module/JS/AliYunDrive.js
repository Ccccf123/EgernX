// 阿里云盘首页净化：逻辑源自 @ddgksf2013（墨鱼手记）alidrive.js（过滤首页 widgets、删除活动/备份推广），Egern 原生写法，未包含会员解锁部分。
export default async function (ctx) {
  try {
    const obj = await ctx.response.json();
    if (obj.result) obj.result = Object.values(obj.result).filter((d) => d.appCode === "file" || d.appCode === "video");
    if (obj.activities) delete obj.activities;
    if (obj.myBackup) delete obj.myBackup;
    return { body: JSON.stringify(obj) };
  } catch (e) { return; }
}
