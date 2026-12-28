/**
 * FlClash 配置覆写脚本（合并版）
 * 上游：AIsouler/MyClash concordScriptLite（https://github.com/AIsouler/MyClash）
 * 合并：保留用户定制策略组/开关/前置规则/地区组/图标与默认项，
 *       吸收上游零宽字符剥离、节点策略组统一、tolerance 30、
 *       nameserver-policy 分流组 DNS、低/高倍率与家宽节点组（开关默认关）、
 *       链式代理/IP 版本偏好等新逻辑；自动选择组保留不删。
 */

const ruleOptionsEnable = {
  "手动选择": true,
  "自动选择": true,
  FCM: true,
  YouTube: true,
  Google: true,
  AI: true,
  GitHub: true,
  Microsoft: true,
  Apple: true,
  Telegram: true,
  Steam: true,
  TikTok: true,
  Twitter: true,
  Muse: true,
  Meta: true,
  Netflix: true,
  Emby: true,
  Spotify: true,
  PayPal: true,
  EHentai: true,
  AdBlock: true,
  "香港": true,
  "日本": true,
  "美国": true,
  "新加坡": true,
  "台湾": true,
  "韩国": true,
  "欧洲": true,
  "生成地区自动选择组": true,
  "生成地区智能选择组": true,
  "过滤非地区节点": true,
  "屏蔽代理QUIC流量": true,
  // 上游新增节点策略组（默认关，打开才生成，不改变现有策略组）
  "低倍率节点": false,
  "高倍率节点": false,
  "家宽节点": false,
  // 上游新增非分流开关（默认关）
  "极简国内外分流模式": false,
  "隐藏地区手动选择组": false,
  "分流组添加所有节点": false,
  "过滤低倍率节点": false,
  "过滤高倍率节点": false,
  "代理IPV4优先": false,
  "代理IPV6优先": false,
  "链式代理": false
};

const prefixRules = [ "RULE-SET,private,DIRECT", "RULE-SET,private_ip,DIRECT,no-resolve", "DOMAIN-SUFFIX,m.mobaiemby.site,Emby", "DOMAIN-SUFFIX,emby.chapanda.site,日本", "DOMAIN-SUFFIX,baozimh.com,Emby", "DOMAIN-SUFFIX,emby.heisi.org,Emby", "DOMAIN-SUFFIX,emby.bangumi.ca,美国", "DOMAIN-SUFFIX,okemby.org,美国", "DOMAIN-SUFFIX,taotu.ink,DIRECT", "DOMAIN-SUFFIX,lite.cn2gias.uk,日本", "DOMAIN-SUFFIX,gz360.tv,默认代理", "DOMAIN-SUFFIX,1fc8ab0.com,默认代理", "DOMAIN-SUFFIX,ms39pn.com,默认代理", "DOMAIN-SUFFIX,eny7kg.com,默认代理", "DOMAIN-SUFFIX,51cg1.com,默认代理", "DOMAIN-SUFFIX,ksfwni.cn,默认代理", "DOMAIN-SUFFIX,doudou520.online,默认代理", "DOMAIN-SUFFIX,4kvm.net,默认代理", "RULE-SET,bahamut,台湾", "RULE-SET,geolocation-cn,直连", "RULE-SET,games_cn,直连", "RULE-SET,games_download_cn,直连", "RULE-SET,synology,直连", "RULE-SET,nvidia_cn,直连", "RULE-SET,apple_cn,直连", "RULE-SET,microsoft_cn,直连", "DOMAIN,fsend.cn,直连", "DOMAIN,international-gfe.download.nvidia.com,直连", "DOMAIN-SUFFIX,ctaiot.com,直连" ];

const customizeProxies = [];

const dialerProxyName = "链式中转";

const excludeFilter = /群|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|地址|频道|电报|无法|说明|提示|访问|支持|教程|关注|更新|作者|加入|超时|收藏|优惠|福利|邀请|好友|失联|选择|剩余|公益|发布|DIZTNA|通路|登录|禁止|定时|渠道|牢记|永久|余额|阁下|本站|刷新|导航|建议|重置|以下|过滤|⚠️|@|t\.me\/\+|\bexpire\b|\bhttps?:\/\/|\.com|\btraffic\b/iu;

const blockForeignQuic = [ "AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((OR,((RULE-SET,cn),(RULE-SET,cn_ip,no-resolve)))))),REJECT" ];

const directProxies = [ {
  name: "🇨🇳 直连 | 双栈",
  type: "direct"
}, {
  name: "🇨🇳 直连 | IPv4优先",
  type: "direct",
  "ip-version": "ipv4-prefer"
}, {
  name: "🇨🇳 直连 | IPv6优先",
  type: "direct",
  "ip-version": "ipv6-prefer"
}, {
  name: "🇨🇳 直连 | 仅IPv4",
  type: "direct",
  "ip-version": "ipv4"
}, {
  name: "🇨🇳 直连 | 仅IPv6",
  type: "direct",
  "ip-version": "ipv6"
} ];

const iconBaseUrl = "https://fastly.jsdelivr.net/gh/AIsouler/MyClash@main/Icons/svg/";

const ruleSetBaseUrl = "https://fastly.jsdelivr.net/gh/appshubcc/bett-rules@meta/geo/";

const regionDefinitions = [ {
  name: "香港",
  type: "region",
  flag: "🇭🇰",
  regex: /🇭🇰|香港|(?<![A-Za-z])HKG?(?![A-Za-z])|hong\s*kong/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/Hong_Kong.png"
}, {
  name: "日本",
  type: "region",
  flag: "🇯🇵",
  regex: /🇯🇵|日本|东京|大阪|京都|(?<![A-Za-z])JPN?(?![A-Za-z])|japan/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/Japan.png"
}, {
  name: "美国",
  type: "region",
  flag: "🇺🇸",
  regex: /🇺🇸|美国|纽约|洛杉矶|旧金山|芝加哥|休斯顿|迈阿密|西雅图|波士顿|华盛顿|拉斯维加斯|圣何塞|(?<![A-Za-z])USA?(?![A-Za-z])|america|united\s*states/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/United_States.png"
}, {
  name: "新加坡",
  type: "region",
  flag: "🇸🇬",
  regex: /🇸🇬|新加坡|狮城|(?<![A-Za-z])SGP?(?![A-Za-z])|singapore/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/Singapore.png"
}, {
  name: "台湾",
  type: "region",
  flag: "🇹🇼",
  regex: /🇹🇼|台湾|台北|高雄|(?<![A-Za-z])TWN?(?![A-Za-z])|taiwan/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/China_Taiwan.png"
}, {
  name: "韩国",
  type: "region",
  flag: "🇰🇷",
  regex: /🇰🇷|韩国|南韩|首尔|釜山|(?<![A-Za-z])(?:KR|KOR)(?![A-Za-z])|korea|seoul/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/South_Korea.png"
}, {
  name: "欧洲",
  type: "region",
  flag: "🇪🇺",
  regex: /🇪🇺|欧洲|欧盟|英国|伦敦|德国|法兰克福|法国|巴黎|荷兰|阿姆斯特丹|西班牙|意大利|瑞士|瑞典|芬兰|(?<![A-Za-z])(?:EU|UK|DE|FR|NL|ES|IT|CH|SE|FI)(?![A-Za-z])|(?<![A-Za-z0-9])GB(?![A-Za-z])|europe|germany|france|netherlands|london|frankfurt/i,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/European_Union.png"
} ];

const lowRateGroupName = "低倍率节点";
const highRateGroupName = "高倍率节点";
const homeGroupName = "家宽节点";

// 上游节点策略组统一：地区/倍率/家宽同一套定义与构建逻辑
const nodeGroupDefinitions = [ ...regionDefinitions, {
  name: lowRateGroupName,
  type: "rate",
  regex: /^(?!.*(?:剩|期)).*(?:(?<![\d.])0(\.[0-5]|[*×✕✖⨯⨉x倍]))|(?:[*×✕✖⨯⨉x]0(?!\.))|^(?!.*(?:客户端|软件)).*下载|低倍|实验性|(?<![A-Za-z])free(?![A-Za-z])/i,
  icon: `${iconBaseUrl}Available.svg`
}, {
  name: highRateGroupName,
  type: "rate",
  regex: /(?:[*×✕✖⨯⨉x](?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?)|(?:(?<![\d.])(?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?(?:倍|[*×✕✖⨯⨉x]))/i,
  icon: `${iconBaseUrl}Airport.svg`
}, {
  name: homeGroupName,
  type: "home",
  regex: /家宽|住宅|原生\s*IP|家庭宽带|\bISP\b|\bRES\b|residential/i,
  icon: `${iconBaseUrl}Home.svg`
} ];

const allRegionDefinitions = [ ...nodeGroupDefinitions ];

const ruleProviderCommonDomain = {
  type: "http",
  format: "mrs",
  interval: 86400,
  behavior: "domain"
};

const ruleProviderCommonIpcidr = {
  type: "http",
  format: "mrs",
  interval: 86400,
  behavior: "ipcidr"
};

const baseRuleProviders = {
  bahamut: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/bahamut.mrs`,
    path: "./ruleset/bahamut.mrs"
  },
  private: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/private.mrs`,
    path: "./ruleset/private.mrs"
  },
  private_ip: {
    ...ruleProviderCommonIpcidr,
    url: `${ruleSetBaseUrl}geoip/private.mrs`,
    path: "./ruleset/private_ip.mrs"
  },
  games_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/category-games@cn.mrs`,
    path: "./ruleset/category-games@cn.mrs"
  },
  games_download_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/category-game-platforms-download@cn.mrs`,
    path: "./ruleset/category-game-platforms-download@cn.mrs"
  },
  synology: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/synology.mrs`,
    path: "./ruleset/synology.mrs"
  },
  nvidia_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/nvidia@cn.mrs`,
    path: "./ruleset/nvidia@cn.mrs"
  },
  apple_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/apple@cn.mrs`,
    path: "./ruleset/apple@cn.mrs"
  },
  microsoft_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/microsoft@cn.mrs`,
    path: "./ruleset/microsoft@cn.mrs"
  },
  "geolocation-cn": {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/geolocation-cn.mrs`,
    path: "./ruleset/geolocation-cn.mrs"
  },
  cn_ip: {
    ...ruleProviderCommonIpcidr,
    url: `${ruleSetBaseUrl}geoip/cn.mrs`,
    path: "./ruleset/cn_ip.mrs"
  },
  "geolocation-!cn": {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/geolocation-!cn.mrs`,
    path: "./ruleset/geolocation-!cn.mrs"
  },
  fakeip_filter: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/fakeip-filter.mrs`,
    path: "./ruleset/fakeip-filter.mrs"
  },
  cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/cn.mrs`,
    path: "./ruleset/cn.mrs"
  }
};

const groupBaseOption = {
  timeout: 5e3,
  url: "https://captive.apple.com",
  "max-failed-times": 3,
  "empty-fallback": "REJECT"
};

const selectBaseOption = {
  ...groupBaseOption,
  type: "select"
};

const urlTestBaseOption = {
  ...groupBaseOption,
  type: "url-test",
  interval: 600,
  lazy: true,
  tolerance: 30,
  "exclude-type": "direct",
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Auto.png",
  hidden: true
};

const smartBaseOption = {
  ...groupBaseOption,
  type: "smart",
  interval: 600,
  lazy: true,
  tolerance: 30,
  "exclude-type": "direct",
  "policy-priority": "",
  icon: `${iconBaseUrl}Smart.svg`,
  hidden: true
};

const baseGroups = [ {
  name: "手动选择",
  baseOption: selectBaseOption,
  includeAll: true,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Static.png"
}, {
  name: "自动选择",
  baseOption: urlTestBaseOption,
  includeAll: true,
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Auto.png"
} ];

const serviceConfigs = [ ...baseGroups, {
  name: "FCM",
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: "默认代理",
  providers: {
    googlefcm: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/googlefcm.mrs`,
      path: "./ruleset/googlefcm.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/FCM.png",
  rules: [ "RULE-SET,googlefcm,FCM" ]
}, {
  name: "YouTube",
  baseOption: selectBaseOption,
  providers: {
    youtube: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/youtube.mrs`,
      path: "./ruleset/youtube.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/YouTube.png",
  rules: [ "RULE-SET,youtube,YouTube" ]
}, {
  name: "Google",
  baseOption: selectBaseOption,
  providers: {
    google: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/google.mrs`,
      path: "./ruleset/google.mrs"
    },
    google_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/google.mrs`,
      path: "./ruleset/google_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Google.png",
  rules: [ "RULE-SET,google,Google" ],
  ipRules: [ "RULE-SET,google_ip,Google" ]
}, {
  name: "AI",
  baseOption: selectBaseOption,
  defaultSelected: "美国",
  providers: {
    ai: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/category-ai-!cn.mrs`,
      path: "./ruleset/ai.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/ChatGPT.png",
  rules: [ "RULE-SET,ai,AI", "DOMAIN,cdn.usefathom.com,AI", "DOMAIN-SUFFIX,intercom.io,AI", "DOMAIN-SUFFIX,intercomcdn.com,AI" ]
}, {
  name: "GitHub",
  baseOption: selectBaseOption,
  providers: {
    github: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/github.mrs`,
      path: "./ruleset/github.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/GitHub.png",
  rules: [ "RULE-SET,github,GitHub" ]
}, {
  name: "Microsoft",
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    microsoft: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/microsoft.mrs`,
      path: "./ruleset/microsoft.mrs"
    },
    microsoft_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/microsoft.mrs`,
      path: "./ruleset/microsoft_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Microsoft.png",
  rules: [ "RULE-SET,microsoft,Microsoft" ],
  ipRules: [ "RULE-SET,microsoft_ip,Microsoft" ]
}, {
  name: "Apple",
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    apple: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/apple.mrs`,
      path: "./ruleset/apple.mrs"
    },
    apple_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/apple.mrs`,
      path: "./ruleset/apple_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Apple.png",
  rules: [ "RULE-SET,apple,Apple" ],
  ipRules: [ "RULE-SET,apple_ip,Apple" ]
}, {
  name: "Telegram",
  baseOption: selectBaseOption,
  providers: {
    telegram: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/telegram.mrs`,
      path: "./ruleset/telegram.mrs"
    },
    telegram_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/telegram.mrs`,
      path: "./ruleset/telegram_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Telegram.png",
  rules: [ "RULE-SET,telegram,Telegram" ],
  ipRules: [ "RULE-SET,telegram_ip,Telegram" ]
}, {
  name: "Steam",
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    steam: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/steam.mrs`,
      path: "./ruleset/steam.mrs"
    },
    steam_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/steam.mrs`,
      path: "./ruleset/steam_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Steam.png",
  rules: [ "RULE-SET,steam,Steam" ],
  ipRules: [ "RULE-SET,steam_ip,Steam" ]
}, {
  name: "TikTok",
  baseOption: selectBaseOption,
  defaultSelected: "日本",
  providers: {
    tiktok: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/tiktok.mrs`,
      path: "./ruleset/tiktok.mrs"
    },
    tiktok_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/tiktok.mrs`,
      path: "./ruleset/tiktok_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/TikTok.png",
  rules: [ "RULE-SET,tiktok,TikTok" ],
  ipRules: [ "RULE-SET,tiktok_ip,TikTok" ]
}, {
  name: "Twitter",
  baseOption: selectBaseOption,
  providers: {
    twitter: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/twitter.mrs`,
      path: "./ruleset/twitter.mrs"
    },
    twitter_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/twitter.mrs`,
      path: "./ruleset/twitter_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Twitter.png",
  rules: [ "RULE-SET,twitter,Twitter" ],
  ipRules: [ "RULE-SET,twitter_ip,Twitter" ]
}, {
  name: "Muse",
  baseOption: selectBaseOption,
  defaultSelected: "美国",
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Muse.png",
  rules: [ "DOMAIN-SUFFIX,muse.ai,Muse", "DOMAIN-SUFFIX,meta.ai,Muse", "DOMAIN-SUFFIX,metaaiusercontent.com,Muse", "DOMAIN-SUFFIX,metaaivm.com,Muse", "DOMAIN-SUFFIX,llama.com,Muse", "DOMAIN-SUFFIX,atmeta.com,Muse", "DOMAIN-SUFFIX,meta.com,Muse", "DOMAIN-SUFFIX,vibes.ai,Muse", "DOMAIN-SUFFIX,facebook.com,Muse", "DOMAIN-SUFFIX,facebook.net,Muse", "DOMAIN-SUFFIX,fbcdn.net,Muse", "DOMAIN-SUFFIX,instagram.com,Muse", "DOMAIN-SUFFIX,cdninstagram.com,Muse" ]
}, {
  name: "Meta",
  baseOption: selectBaseOption,
  providers: {
    meta: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/meta.mrs`,
      path: "./ruleset/meta.mrs"
    },
    facebook_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/facebook.mrs`,
      path: "./ruleset/facebook_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Meta.png",
  rules: [ "RULE-SET,meta,Meta" ],
  ipRules: [ "RULE-SET,facebook_ip,Meta" ]
}, {
  name: "Netflix",
  baseOption: selectBaseOption,
  providers: {
    netflix: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/netflix.mrs`,
      path: "./ruleset/netflix.mrs"
    },
    netflix_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/netflix.mrs`,
      path: "./ruleset/netflix_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Netflix.png",
  rules: [ "RULE-SET,netflix,Netflix" ],
  ipRules: [ "RULE-SET,netflix_ip,Netflix" ]
}, {
  name: "Emby",
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    emby: {
      type: "http",
      format: "yaml",
      interval: 86400,
      behavior: "domain",
      url: "https://raw.githubusercontent.com/Ccccf123/EgernX/main/Flclash/Emby.yaml",
      path: "./ruleset/emby.yaml"
    },
    emby_ip: {
      type: "http",
      format: "yaml",
      interval: 86400,
      behavior: "ipcidr",
      url: "https://raw.githubusercontent.com/Ccccf123/EgernX/main/Flclash/Emby_ip.yaml",
      path: "./ruleset/emby_ip.yaml"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Emby.png",
  rules: [ "RULE-SET,emby,Emby" ],
  ipRules: [ "RULE-SET,emby_ip,Emby,no-resolve" ]
}, {
  name: "Spotify",
  baseOption: selectBaseOption,
  direct: true,
  providers: {
    spotify: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/spotify.mrs`,
      path: "./ruleset/spotify.mrs"
    },
    spotify_ip: {
      ...ruleProviderCommonIpcidr,
      url: `${ruleSetBaseUrl}geoip/spotify.mrs`,
      path: "./ruleset/spotify_ip.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Spotify.png",
  rules: [ "RULE-SET,spotify,Spotify" ],
  ipRules: [ "RULE-SET,spotify_ip,Spotify" ]
}, {
  name: "PayPal",
  baseOption: selectBaseOption,
  defaultSelected: "美国",
  providers: {
    paypal: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/paypal.mrs`,
      path: "./ruleset/paypal.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/PayPal.png",
  rules: [ "RULE-SET,paypal,PayPal" ]
}, {
  name: "EHentai",
  baseOption: selectBaseOption,
  direct: true,
  defaultSelected: "美国",
  providers: {
    ehentai: {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/ehentai.mrs`,
      path: "./ruleset/ehentai.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/EHentai.png",
  rules: [ "RULE-SET,ehentai,EHentai" ]
}, {
  name: "AdBlock",
  baseOption: selectBaseOption,
  reject: true,
  priority: true,
  providers: {
    "category-ads": {
      ...ruleProviderCommonDomain,
      url: `${ruleSetBaseUrl}geosite/category-ads.mrs`,
      path: "./ruleset/category-ads.mrs"
    }
  },
  icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/AdBlock.png",
  rules: [ "RULE-SET,category-ads,AdBlock" ]
} ];

const invisibleCharsRegex = /[\u00AD\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u115F\u1160\u3164\uFFA0]/g;

function toMatchableName(name) {
  return typeof name === "string" ? name.replace(invisibleCharsRegex, "") : name;
}

const regionMatchCache = new Map;

function getMatchedRegions(proxyName) {
  if (regionMatchCache.has(proxyName)) {
    return regionMatchCache.get(proxyName);
  }
  const matchableName = toMatchableName(proxyName);
  const regions = allRegionDefinitions.filter(region => region.regex.test(matchableName));
  regionMatchCache.set(proxyName, regions);
  return regions;
}

const flagRegex = /[\u{1F1E6}-\u{1F1FF}]{2}/u;

function normalizeProxyName(proxy) {
  const originalName = proxy.name;
  const strippedName = toMatchableName(originalName);
  if (typeof strippedName !== "string" || !strippedName.trim()) return proxy;
  const flag = strippedName.match(flagRegex)?.[0];
  const nameWithoutFlag = (flag ? strippedName.replace(flag, "") : strippedName).replace(/\s+/g, " ").trim();
  const matchedRegions = getMatchedRegions(originalName);
  const regionFlag = flag || matchedRegions.find(region => region.flag)?.flag;
  const normalizedName = regionFlag ? `${regionFlag} ${nameWithoutFlag}` : nameWithoutFlag;
  if (normalizedName !== originalName) {
    regionMatchCache.set(normalizedName, matchedRegions);
  }
  return normalizedName === originalName ? proxy : {
    ...proxy,
    name: normalizedName
  };
}

function fixDialerProxy(proxy, renameMap, normalizedProxyNames) {
  const target = proxy["dialer-proxy"];
  if (!target) return proxy;
  if (renameMap.has(target)) {
    return {
      ...proxy,
      "dialer-proxy": renameMap.get(target)
    };
  }
  if (normalizedProxyNames.has(target)) {
    return proxy;
  }
  const copy = {
    ...proxy
  };
  delete copy["dialer-proxy"];
  return copy;
}

function getIpVersionPreference() {
  const ipv4PreferEnabled = ruleOptionsEnable.代理IPV4优先;
  const ipv6PreferEnabled = ruleOptionsEnable.代理IPV6优先;
  if (ipv4PreferEnabled && !ipv6PreferEnabled) return "ipv4-prefer";
  if (ipv6PreferEnabled && !ipv4PreferEnabled) return "ipv6-prefer";
  return null;
}

function filterAndNormalizeProxies(config) {
  regionMatchCache.clear();
  const filterLowRateProxiesEnabled = ruleOptionsEnable.过滤低倍率节点;
  const filterHighRateProxiesEnabled = ruleOptionsEnable.过滤高倍率节点;
  const filterNonRegionProxiesEnabled = ruleOptionsEnable.过滤非地区节点;
  const originalProxies = config.proxies || [];
  const filteredRawProxies = originalProxies.filter(proxy => {
    const type = String(proxy.type ?? "").toLowerCase();
    if (type === "direct" || type === "reject" || type === "rematch" || type === "tailscale" || type === "dns") return false;
    const matchableName = toMatchableName(proxy.name);
    const matchedGroups = getMatchedRegions(proxy.name);
    const isRateFiltered = filterLowRateProxiesEnabled && matchedGroups.some(g => g.name === lowRateGroupName) || filterHighRateProxiesEnabled && matchedGroups.some(g => g.name === highRateGroupName);
    if (isRateFiltered) return false;
    if (!filterNonRegionProxiesEnabled) return true;
    const isRegionProxy = getMatchedRegions(proxy.name).some(region => regionDefinitions.includes(region));
    return isRegionProxy || !excludeFilter.test(matchableName);
  });
  const renameMap = new Map;
  const normalizedProxies = [];
  const uniqueNames = new Set;
  for (const rawProxy of filteredRawProxies) {
    const normalized = normalizeProxyName(rawProxy);
    if (normalized.name !== rawProxy.name) {
      renameMap.set(rawProxy.name, normalized.name);
    }
    if (!uniqueNames.has(normalized.name)) {
      uniqueNames.add(normalized.name);
      normalizedProxies.push(normalized);
    }
  }
  const normalizedProxyNames = new Set(normalizedProxies.map(p => p.name));
  const filteredProxies = normalizedProxies.map(proxy => fixDialerProxy(proxy, renameMap, normalizedProxyNames));
  if (!filteredProxies.length) {
    throw new Error("配置文件中未找到任何代理节点，请使用机场提供的配置文件进行覆写");
  }
  const ipVersionPreference = getIpVersionPreference();
  if (ipVersionPreference) {
    return filteredProxies.map(proxy => proxy["ip-version"] === ipVersionPreference ? proxy : {
      ...proxy,
      "ip-version": ipVersionPreference
    });
  }
  return filteredProxies;
}

function createRegionGroup(name, icon, proxies) {
  const generateRegionAutoSelectEnabled = ruleOptionsEnable.生成地区自动选择组;
  const generateRegionSmartEnabled = ruleOptionsEnable.生成地区智能选择组;
  const urlTestName = `${name}-自动选择`;
  const smartName = `${name}-智能选择`;
  const nestedProxies = [];
  const nestedGroups = [];
  if (generateRegionAutoSelectEnabled) {
    nestedProxies.push(urlTestName);
    nestedGroups.push({
      ...urlTestBaseOption,
      name: urlTestName,
      proxies: proxies
    });
  }
  if (generateRegionSmartEnabled) {
    nestedProxies.push(smartName);
    nestedGroups.push({
      ...smartBaseOption,
      name: smartName,
      proxies: proxies
    });
  }
  return [ {
    ...selectBaseOption,
    name: name,
    icon: icon,
    proxies: [ ...nestedProxies, ...proxies ],
    hidden: Boolean(ruleOptionsEnable.隐藏地区手动选择组)
  }, ...nestedGroups ];
}

function buildRegionGroups(filteredProxies, customProxies) {
  const isRegionGroupEnabled = region => Boolean(ruleOptionsEnable[region.name]);
  const regionGroups = Object.fromEntries(allRegionDefinitions.map(({name: name}) => [ name, [] ]));
  const otherProxies = [];
  for (const proxy of [ ...filteredProxies, ...customProxies ]) {
    const matchedRegions = getMatchedRegions(proxy.name);
    const isRegionProxy = matchedRegions.some(region => region.type === "region" && isRegionGroupEnabled(region));
    for (const region of matchedRegions) {
      regionGroups[region.name].push(proxy.name);
    }
    if (!isRegionProxy) {
      otherProxies.push(proxy.name);
    }
  }
  const generatedRegionGroups = allRegionDefinitions.filter(r => regionGroups[r.name].length > 0 && isRegionGroupEnabled(r) && true).flatMap(r => createRegionGroup(r.name, r.icon, regionGroups[r.name]));
  if (otherProxies.length > 0) {
    generatedRegionGroups.push(...createRegionGroup("其他节点", "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/WorldMap.png", otherProxies));
  }
  return generatedRegionGroups;
}

function buildCustomizeGroups(filteredProxies, customizeList = customizeProxies) {
  const chainEnabled = ruleOptionsEnable.链式代理;
  if (!customizeList.length) {
    if (chainEnabled) {
      throw new Error("启用失败，请在脚本中添加自定义节点后尝试");
    }
    return {
      customProxies: [],
      customProxyNames: [],
      customGroup: null
    };
  }
  const usedNames = new Set(filteredProxies.map(p => p.name));
  const customPrefix = "自建-";
  const customProxies = [];
  for (const proxy of customizeList) {
    const normalized = normalizeProxyName(proxy);
    let name = normalized.name;
    while (usedNames.has(name)) {
      name = normalizeProxyName({
        name: `${customPrefix}${name}`
      }).name.replace(`${customPrefix} `, customPrefix);
    }
    usedNames.add(name);
    let customProxy = name === normalized.name ? normalized : {
      ...normalized,
      name: name
    };
    if (chainEnabled && customProxy["dialer-proxy"] !== dialerProxyName) {
      customProxy = {
        ...customProxy,
        "dialer-proxy": dialerProxyName
      };
    }
    customProxies.push(customProxy);
  }
  const customProxyNames = customProxies.map(p => p.name);
  const customGroup = {
    ...selectBaseOption,
    name: chainEnabled ? "链式落地" : "自建节点",
    proxies: customProxyNames,
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Server.png"
  };
  return {
    customProxies: customProxies,
    customProxyNames: customProxyNames,
    customGroup: customGroup
  };
}

function buildMinimalFunctionalGroups(allProxyNames, customGroupNames, chainGroup) {
  const autoSelectEnabled = ruleOptionsEnable.自动选择;
  const defaultGroup = {
    ...selectBaseOption,
    name: "默认代理",
    proxies: [ ...allProxyNames, ...autoSelectEnabled ? [ "自动选择" ] : [] ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Proxy.png"
  };
  const autoSelectGroup = {
    ...urlTestBaseOption,
    name: "自动选择",
    proxies: allProxyNames,
    hidden: true,
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Auto.png"
  };
  const directGroup = {
    ...selectBaseOption,
    name: "直连",
    proxies: [ ...directProxies.map(p => p.name) ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/China.png",
    hidden: true
  };
  const globalGroup = {
    ...selectBaseOption,
    name: "GLOBAL",
    proxies: [ defaultGroup.name, ...customGroupNames, ...chainGroup ? [ chainGroup.name ] : [], ...autoSelectEnabled ? [ autoSelectGroup.name ] : [], directGroup.name ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Global.png"
  };
  return {
    globalGroup: globalGroup,
    functionalGroups: [ defaultGroup, ...autoSelectEnabled ? [ autoSelectGroup ] : [] ],
    functionalRules: [],
    functionalIpRules: [],
    priorityRules: [],
    finalRuleProviders: {
      ...baseRuleProviders
    },
    chainGroup: chainGroup,
    directGroup: directGroup
  };
}

function buildFunctionalGroups(filteredProxies, generatedRegionGroups, customizeInfo) {
  const functionalGroups = [];
  const functionalRules = [];
  const functionalIpRules = [];
  const priorityRules = [];
  const finalRuleProviders = {
    ...baseRuleProviders
  };
  const {customProxyNames: customProxyNames = [], customGroup: customGroup = null} = customizeInfo || {};
  const filteredProxyNames = filteredProxies.map(p => p.name);
  const allProxiesNames = [ ...filteredProxyNames, ...customProxyNames ];
  const groupNamesOfSelect = generatedRegionGroups.filter(g => g.type === "select").map(g => g.name);
  const baseGroupNames = baseGroups.filter(g => ruleOptionsEnable[g.name]).map(g => g.name);
  const customGroupNames = customGroup ? [ customGroup.name ] : [];
  const chainGroup = ruleOptionsEnable.链式代理 && customGroup ? {
    ...selectBaseOption,
    name: dialerProxyName,
    proxies: filteredProxyNames,
    icon: `${iconBaseUrl}Bypass.svg`
  } : null;
  if (ruleOptionsEnable.极简国内外分流模式) {
    return buildMinimalFunctionalGroups(allProxiesNames, customGroupNames, chainGroup);
  }
  functionalGroups.push({
    ...selectBaseOption,
    name: "默认代理",
    proxies: [ ...groupNamesOfSelect, ...baseGroupNames, ...customGroupNames ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Proxy.png"
  });
  for (const svc of serviceConfigs) {
    if (!ruleOptionsEnable[svc.name]) continue;
    (svc.priority ? priorityRules : functionalRules).push(...svc.rules || []);
    functionalIpRules.push(...svc.ipRules || []);
    Object.assign(finalRuleProviders, svc.providers || {});
    const groupProxies = svc.includeAll ? [ ...allProxiesNames ] : svc.reject ? [ "REJECT", "REJECT-DROP", "PASS" ] : [ "默认代理", ...customGroupNames, ...baseGroupNames, ...groupNamesOfSelect, ...ruleOptionsEnable.分流组添加所有节点 ? allProxiesNames : [], ...svc.direct ? [ "直连" ] : [] ];
    const selected = groupProxies.includes(svc.defaultSelected) ? svc.defaultSelected : undefined;
    functionalGroups.push({
      ...svc.baseOption,
      name: svc.name,
      ...svc.icon && {
        icon: svc.icon
      },
      proxies: groupProxies,
      ...selected !== undefined && {
        "default-selected": selected
      }
    });
  }
  functionalGroups.push({
    ...selectBaseOption,
    name: "漏网之鱼",
    proxies: [ "默认代理", "直连", ...groupNamesOfSelect ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Stack.png"
  });
  const directGroup = {
    ...selectBaseOption,
    name: "直连",
    proxies: [ ...directProxies.map(p => p.name) ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/flag/China.png",
    hidden: Boolean(ruleOptionsEnable.隐藏地区手动选择组)
  };
  const globalGroup = {
    ...selectBaseOption,
    name: "GLOBAL",
    proxies: [ ...functionalGroups.map(g => g.name), ...customGroupNames, ...chainGroup ? [ chainGroup.name ] : [], directGroup.name, ...generatedRegionGroups.map(g => g.name) ],
    icon: "https://raw.githubusercontent.com/aaANDkk/Qure_Style_SVG/main/icon/png/common/Global.png"
  };
  return {
    globalGroup: globalGroup,
    functionalGroups: functionalGroups,
    functionalRules: functionalRules,
    functionalIpRules: functionalIpRules,
    priorityRules: priorityRules,
    finalRuleProviders: finalRuleProviders,
    chainGroup: chainGroup,
    directGroup: directGroup
  };
}

const commonDnsList = [ "223.5.5.5", "223.6.6.6", "2400:3200::1", "2400:3200:baba::1", "alidns", "119.29.29.29", "119.28.28.28", "182.254.116.116", "182.254.118.118", "1.12.12.12", "120.53.53.53", "2402:4e00::", "2402:4e00:1::", "doh.pub", "dot.pub", "dns.pub", "dnspod", "114.114.114.114", "114.114.115.115", "114.114.114.119", "114.114.115.119", "114.114.114.110", "114.114.115.110", "180.76.76.76", "2400:da00::6666", "dns.baidu", "1.2.4.8", "210.2.4.8", "2001:dc7:1000::1", "cnnic", "101.226.4.6", "218.30.118.6", "123.125.81.6", "140.207.198.6", "2400:8800:1::6", "2400:8800:2::6", "doh.360", "dot.360", "dns.360", "180.184.1.1", "180.184.2.2", "117.50.11.11", "117.50.22.22", "52.80.66.66", "117.50.10.10", "52.80.52.52", "117.50.60.30", "52.80.60.30", "2400:7fc0:849e:200::4", "2404:c2c0:85d8:901::4", "2400:7fc0:849e:200::8", "2404:c2c0:85d8:901::8", "onedns.net", "101.6.6.6", "2001:da8::666", "240c::6666", "240c::6644", "202.141.162.123", "202.141.178.13", "101.101.101.101", "101.102.103.104", "2001:de4::101", "2001:de4::102", "quad101", "twnic", "1.1.1.1", "1.0.0.1", "1.1.1.2", "1.0.0.2", "1.1.1.3", "1.0.0.3", "2606:4700:4700::1111", "2606:4700:4700::1001", "2606:4700:4700::1112", "2606:4700:4700::1002", "2606:4700:4700::1113", "2606:4700:4700::1003", "dns.cloudflare", "cloudflare-dns", "one.one.one.one", "8.8.8.8", "8.8.4.4", "2001:4860:4860::8888", "2001:4860:4860::8844", "2001:4860:4860::6464", "2001:4860:4860::64", "dns.google", "9.9.9.9", "9.9.9.10", "9.9.9.11", "149.112.112.9", "149.112.112.10", "149.112.112.11", "149.112.112.112", "2620:fe::fe", "2620:fe::9", "2620:fe::10", "2620:fe::11", "quad9", "208.67.222.222", "208.67.220.220", "208.67.222.123", "208.67.220.123", "146.112.41.2", "146.112.41.3", "146.112.41.4", "146.112.41.5", "2620:119:35::35", "2620:119:53::53", "2620:119:35::123", "2620:119:53::123", "2620:119:fc::2", "2620:119:fc::3", "2620:119:fc::4", "2620:119:fc::5", "2620:0:ccc::2", "2620:0:ccd::2", "opendns", "94.140.14.14", "94.140.15.15", "94.140.14.15", "94.140.15.16", "94.140.14.140", "94.140.14.141", "2a10:50c0::ad1:ff", "2a10:50c0::ad2:ff", "2a10:50c0::bad1:ff", "2a10:50c0::bad2:ff", "2a10:50c0::1:ff", "2a10:50c0::2:ff", "adguard", "76.76.2.0", "76.76.2.1", "76.76.2.2", "76.76.2.3", "76.76.2.4", "76.76.2.5", "76.76.2.11", "76.76.10.0", "76.76.10.1", "76.76.10.2", "76.76.10.3", "76.76.10.4", "76.76.10.5", "76.76.10.11", "76.76.19.19", "76.223.122.150", "2606:1a40::", "2606:1a40::1", "2606:1a40::2", "2606:1a40::3", "2606:1a40::4", "2606:1a40::5", "2606:1a40::11", "2606:1a40:1::", "2606:1a40:1::1", "2606:1a40:1::2", "2606:1a40:1::3", "2606:1a40:1::4", "2606:1a40:1::5", "2606:1a40:1::11", "controld", "185.228.168.9", "185.228.169.9", "185.228.168.10", "185.228.169.11", "185.228.168.168", "185.228.169.168", "2a0d:2a00:1::", "2a0d:2a00:1::1", "2a0d:2a00:1::2", "2a0d:2a00:2::", "2a0d:2a00:2::1", "2a0d:2a00:2::2", "cleanbrowsing", "77.88.8.8", "77.88.8.1", "77.88.8.88", "77.88.8.2", "77.88.8.7", "77.88.8.3", "2a02:6b8::feed:0ff", "2a02:6b8:0:1::feed:0ff", "2a02:6b8::feed:bad", "2a02:6b8:0:1::feed:bad", "2a02:6b8::feed:a11", "2a02:6b8:0:1::feed:a11", "yandex", "156.154.70.1", "156.154.71.1", "156.154.70.2", "156.154.71.2", "2610:a1:1018::1", "2610:a1:1019::1", "194.242.2.2", "194.242.2.3", "194.242.2.4", "194.242.2.5", "194.242.2.6", "194.242.2.9", "2a07:e340::2", "2a07:e340::3", "2a07:e340::4", "2a07:e340::5", "2a07:e340::6", "2a07:e340::9", "mullvad", "74.82.42.42", "2001:470:20::2", "ordns.he.net", "185.222.222.222", "45.11.45.11", "2a09::", "2a11::", "dns.sb", "doh.sb", "4.2.2.1", "4.2.2.2", "4.2.2.3", "4.2.2.4", "4.2.2.5", "4.2.2.6", "8.26.56.26", "8.20.247.20", "comodo", "64.6.64.6", "64.6.65.6", "216.146.35.35", "216.146.36.36", "nextdns", "dns.apple" ];

const chinaDNS = [ "223.5.5.5#DIRECT", "119.29.29.29#DIRECT" ];

const foreignDNS = [ "1.1.1.1#默认代理", "https://dns.google/dns-query#默认代理" ];

const defaultDNS = [ "114.114.114.114#DIRECT", "tls://223.5.5.5#DIRECT", "https://1.12.12.12/dns-query#DIRECT" ];

const proxyServerDNS = [ "114.114.114.114#DIRECT", "tls://223.5.5.5#DIRECT", "https://doh.pub/dns-query#DIRECT" ];

function buildRuleSetDnsPolicy() {
  if (ruleOptionsEnable.极简国内外分流模式) return {};
  const foreignDnsWithoutSuffix = normalizeDnsList(foreignDNS);
  const ruleSetDnsPolicy = {};
  for (const svc of serviceConfigs) {
    if (svc.reject || svc.direct || !ruleOptionsEnable[svc.name] || !svc.providers) continue;
    const groupDns = foreignDnsWithoutSuffix.map(dns => `${dns}#${svc.name}`);
    for (const [providerName, provider] of Object.entries(svc.providers)) {
      if (provider.behavior === "domain") ruleSetDnsPolicy[`rule-set:${providerName}`] = groupDns;
    }
  }
  return ruleSetDnsPolicy;
}

function hostSpecificity(pattern) {
  if (pattern.startsWith("+.")) return 2;
  if (pattern.startsWith(".")) return 1;
  if (pattern.includes("*")) return 0;
  return 3;
}

function matchDomainPattern(pattern, domains) {
  pattern = pattern.toLowerCase();
  if (!pattern.includes("*") && !pattern.startsWith("+.") && !pattern.startsWith(".")) {
    return typeof domains === "string" ? domains.toLowerCase() === pattern : [ ...domains ].some(d => d.toLowerCase() === pattern);
  }
  const domainList = typeof domains === "string" ? [ domains.toLowerCase() ] : [ ...domains ].map(d => d.toLowerCase());
  if (pattern.startsWith("+.")) {
    const suffix = pattern.slice(2);
    return domainList.some(domain => domain === suffix || domain.endsWith(`.${suffix}`));
  }
  if (pattern.startsWith(".")) {
    const suffix = pattern.slice(1);
    return domainList.some(domain => domain !== suffix && domain.endsWith(`.${suffix}`));
  }
  const patternParts = pattern.split(".");
  return domainList.some(domain => {
    const domainParts = domain.split(".");
    return patternParts.length === domainParts.length && patternParts.every((part, index) => part === "*" || part === domainParts[index]);
  });
}

function createDomainMatcher(domains) {
  const exact = new Set;
  const suffixes = new Set;
  const properSuffixes = new Set;
  const splitDomains = [];
  for (const raw of domains) {
    const domain = raw.toLowerCase();
    if (exact.has(domain)) continue;
    exact.add(domain);
    const parts = domain.split(".");
    splitDomains.push(parts);
    suffixes.add(domain);
    for (let i = 1; i < parts.length; i++) {
      const suffix = parts.slice(i).join(".");
      suffixes.add(suffix);
      properSuffixes.add(suffix);
    }
  }
  let wildcardIndex = null;
  const candidatesOf = key => {
    if (!wildcardIndex) {
      wildcardIndex = new Map;
      for (const parts of splitDomains) {
        for (let i = 0; i <= parts.length; i++) {
          const indexKey = `${parts.length}:${parts.slice(i).join(".")}`;
          const list = wildcardIndex.get(indexKey);
          if (list) list.push(parts); else wildcardIndex.set(indexKey, [ parts ]);
        }
      }
    }
    return wildcardIndex.get(key) || [];
  };
  return rawPattern => {
    const pattern = String(rawPattern).toLowerCase();
    if (pattern.startsWith("+.")) return suffixes.has(pattern.slice(2));
    if (pattern.startsWith(".")) return properSuffixes.has(pattern.slice(1));
    if (!pattern.includes("*")) return exact.has(pattern);
    const patternParts = pattern.split(".");
    const key = `${patternParts.length}:${patternParts.slice(patternParts.lastIndexOf("*") + 1).join(".")}`;
    return candidatesOf(key).some(parts => patternParts.every((part, index) => part === "*" || part === parts[index]));
  };
}

function createHostFinder(hostEntries) {
  const exact = new Map;
  const plus = new Map;
  const dot = new Map;
  const wildcards = [];
  hostEntries.forEach((entry, index) => {
    const pattern = entry[0].toLowerCase();
    const level = hostSpecificity(pattern);
    if (level === 0) {
      wildcards.push(entry);
      return;
    }
    const [map, key] = level === 3 ? [ exact, pattern ] : level === 2 ? [ plus, pattern.slice(2) ] : [ dot, pattern.slice(1) ];
    if (!map.has(key)) map.set(key, {
      entry: entry,
      index: index
    });
  });
  const firstOf = (map, keys) => {
    let found = null;
    for (const key of keys) {
      const item = map.get(key);
      if (item && (!found || item.index < found.index)) found = item;
    }
    return found?.entry;
  };
  return domain => {
    const exactEntry = exact.get(domain)?.entry;
    if (exactEntry) return exactEntry;
    const parts = domain.split(".");
    const suffixes = parts.map((_, i) => parts.slice(i).join("."));
    return firstOf(plus, suffixes) ?? firstOf(dot, suffixes.slice(1)) ?? wildcards.find(([pattern]) => matchDomainPattern(pattern, domain));
  };
}

function applyHostsToProxies(proxies, hosts) {
  if (!hosts || typeof hosts !== "object") return proxies;
  const hostEntries = Object.entries(hosts).filter(([, value]) => typeof value === "string" && value.length > 0 || Array.isArray(value) && value.length > 0).sort((a, b) => hostSpecificity(b[0]) - hostSpecificity(a[0]));
  if (hostEntries.length === 0) return proxies;
  const targetOf = value => {
    if (Array.isArray(value)) value = value.find(v => typeof v === "string" && v.length > 0);
    return typeof value === "string" && value.length > 0 ? value : null;
  };
  const findHost = createHostFinder(hostEntries);
  const resolveCache = new Map;
  const resolve = server => {
    const cached = resolveCache.get(server);
    if (cached !== undefined) return cached;
    const seen = new Set;
    let current = server.toLowerCase();
    let result = server;
    while (!seen.has(current)) {
      seen.add(current);
      const entry = findHost(current);
      const target = entry && targetOf(entry[1]);
      if (!target) break;
      result = target;
      current = target.toLowerCase();
    }
    resolveCache.set(server, result);
    return result;
  };
  return proxies.map(proxy => {
    if (typeof proxy.server !== "string") return proxy;
    const server = resolve(proxy.server);
    if (server === proxy.server) return proxy;
    return {
      ...proxy,
      server: server
    };
  });
}

function stripDnsSuffix(dns) {
  const str = String(dns);
  const hashIndex = str.indexOf("#");
  if (hashIndex === -1) return str;
  const prefix = str.slice(0, hashIndex).trim();
  if (prefix.length === 0) return "";
  const suffix = str.slice(hashIndex + 1).toLowerCase().trim();
  if (suffix.includes("direct") || suffix.includes("直连")) return prefix + "#DIRECT";
  return prefix;
}

function isIpAddress(server) {
  if (typeof server !== 'string') return false;
  const value = server.trim();
  if (value.length === 0) return false;

  const isIpv4 = (str) => {
    const octets = str.split('.');
    return octets.length === 4 && octets.every((octet) => /^(?:0|[1-9]\d{0,2})$/.test(octet) && Number(octet) <= 255);
  };

  if (isIpv4(value)) return true;

  let candidate = value;
  if (candidate.startsWith('[') && candidate.endsWith(']')) {
    candidate = candidate.slice(1, -1);
  }
  const zoneIndex = candidate.indexOf('%');
  if (zoneIndex !== -1) {
    const zone = candidate.slice(zoneIndex + 1);
    if (zone.length === 0 || /[\s%]/.test(zone)) return false;
    candidate = candidate.slice(0, zoneIndex);
  }
  if (!candidate.includes(':')) return false;

  const sections = candidate.split('::');
  if (sections.length > 2) return false;

  const countGroups = (section, allowIpv4Tail) => {
    if (section.length === 0) return 0;

    const tokens = section.split(':');
    let groups = 0;

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (i === tokens.length - 1 && allowIpv4Tail && token.includes('.')) {
        if (!isIpv4(token)) return null;
        groups += 2;
      } else if (/^[0-9a-fA-F]{1,4}$/.test(token)) {
        groups += 1;
      } else {
        return null;
      }
    }

    return groups;
  };

  if (sections.length === 2) {
    const headGroups = countGroups(sections[0], false);
    const tailGroups = countGroups(sections[1], true);
    return headGroups !== null && tailGroups !== null && headGroups + tailGroups <= 7;
  }

  return countGroups(candidate, true) === 8;
}

function simplifyDomainPolicy(policy) {
  const groups = new Map;
  for (const [domain, dns] of Object.entries(policy)) {
    const dnsKey = JSON.stringify(Array.isArray(dns) ? [ ...dns ].sort() : dns);
    if (domain.startsWith("+.") || domain.startsWith(".") || domain.includes("*")) {
      groups.set(`keep:${domain}`, [ {
        domain: domain,
        dns: dns,
        dnsKey: dnsKey
      } ]);
      continue;
    }
    const parts = domain.split(".");
    if (parts.length < 3) {
      groups.set(`keep:${domain}`, [ {
        domain: domain,
        dns: dns,
        dnsKey: dnsKey
      } ]);
      continue;
    }
    const suffix = parts.slice(-2).join(".");
    if (!groups.has(suffix)) {
      groups.set(suffix, []);
    }
    groups.get(suffix).push({
      domain: domain,
      dns: dns,
      dnsKey: dnsKey
    });
  }
  const result = {};
  for (const [suffix, domains] of groups) {
    const firstDnsKey = domains[0].dnsKey;
    const sameDns = domains.every(({dnsKey: dnsKey}) => dnsKey === firstDnsKey);
    if (domains.length >= 2 && sameDns) {
      result[`.${suffix}`] = domains[0].dns;
    } else {
      for (const {domain: domain, dns: dns} of domains) {
        result[domain] = dns;
      }
    }
  }
  return result;
}

function canonicalIp(ip) {
  if (typeof ip !== "string" || !ip.includes(":")) return ip;
  const halves = ip.trim().toLowerCase().split("::");
  if (halves.length > 2) return ip;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const fill = 8 - head.length - tail.length;
  if (halves.length === 2 ? fill < 1 : fill !== 0) return ip;
  const groups = [ ...head, ...Array(halves.length === 2 ? fill : 0).fill("0"), ...tail ];
  if (!groups.every(group => /^[0-9a-f]{1,4}$/.test(group))) return ip;
  const parts = groups.map(group => parseInt(group, 16).toString(16));
  let bestStart = -1;
  let bestLength = 1;
  for (let i = 0; i < 8; ) {
    if (parts[i] !== "0") {
      i++;
      continue;
    }
    let end = i;
    while (end < 8 && parts[end] === "0") end++;
    if (end - i > bestLength) {
      bestStart = i;
      bestLength = end - i;
    }
    i = end;
  }
  if (bestStart < 0) return parts.join(":");
  return `${parts.slice(0, bestStart).join(":")}::${parts.slice(bestStart + bestLength).join(":")}`;
}

const commonDnsIps = new Set(commonDnsList.filter(dns => isIpAddress(dns)).map(dns => canonicalIp(dns)));

const commonDnsKeywords = commonDnsList.filter(dns => !isIpAddress(dns));

function toNonEmptyList(raw) {
  return (Array.isArray(raw) ? raw : raw === undefined || raw === null ? [] : [ raw ]).filter(value => String(value ?? "").trim() !== "");
}

function toDnsList(raw) {
  return toNonEmptyList(raw);
}

function normalizeDnsList(dnsValue) {
  return toNonEmptyList(dnsValue).map(stripDnsSuffix).filter(dns => dns.length > 0);
}

function parseDnsAddress(dns) {
  const value = String(dns ?? "").trim().toLowerCase().split("#", 1)[0].trim();
  if (value.length === 0) return {
    host: "",
    port: ""
  };
  const schemeMatch = value.match(/^([a-z][a-z0-9+.-]*):\/\//);
  let rest = (schemeMatch ? value.slice(schemeMatch[0].length) : value).split(/[/?]/, 1)[0];
  rest = rest.slice(rest.lastIndexOf("@") + 1);
  if (rest.length === 0) return {
    host: "",
    port: ""
  };
  const bracketed = rest.match(/^\[([^\]]*)\](?::(\d+))?$/);
  if (bracketed) return {
    host: canonicalIp(bracketed[1]),
    port: bracketed[2] || "53"
  };
  if (rest.indexOf(":") === rest.lastIndexOf(":")) {
    const [host, port] = rest.split(":");
    return {
      host: canonicalIp(host),
      port: port || "53"
    };
  }
  return {
    host: canonicalIp(rest),
    port: "53"
  };
}

function parseListenValue(listenValue) {
  if (typeof listenValue !== "string") return {
    host: "",
    port: ""
  };
  const value = listenValue.trim().toLowerCase();
  if (value.length === 0) return {
    host: "",
    port: ""
  };
  const match = value.match(/^(?:\[([^\]]*)\]|([^:\]]*))(?::(\d+))?$/);
  if (!match) return {
    host: "",
    port: ""
  };
  return {
    host: canonicalIp((match[1] ?? match[2] ?? "").trim()),
    port: match[3] ?? ""
  };
}

function isLoopbackHost(host) {
  if (host === 'localhost') return true;

  const isLoopbackIpv4 = (address) => address.startsWith('127.') && isIpAddress(address);
  if (isLoopbackIpv4(host)) return true;
  if (!host.includes(':')) return false;

  const zoneIndex = host.indexOf('%');
  if (zoneIndex !== -1) {
    if (zoneIndex === host.length - 1) return false;
    host = host.slice(0, zoneIndex);
  }

  const lastColon = host.lastIndexOf(':');
  const tail = host.slice(lastColon + 1);
  let normalized = host;
  if (tail.includes('.')) {
    if (!isLoopbackIpv4(tail)) return false;
    const octets = tail.split('.').map(Number);
    const hexTail = `${((octets[0] << 8) | octets[1]).toString(16)}:${((octets[2] << 8) | octets[3]).toString(16)}`;
    normalized = `${host.slice(0, lastColon + 1)}${hexTail}`;
  }

  normalized = canonicalIp(normalized);
  return normalized === '::1' || /^::ffff:7f[0-9a-f]{2}:[0-9a-f]{1,4}$/.test(normalized);
}

function isLocalListenTarget(target, listen) {
  if (!listen || listen.port.length === 0) return false;
  if (target.host.length === 0 || target.port !== listen.port) return false;
  if (target.host === listen.host) return true;
  const listenHost = listen.host;
  return isLoopbackHost(target.host) && (listenHost.length === 0 || listenHost === "0.0.0.0" || listenHost === "::" || isLoopbackHost(listenHost));
}

function isLocalListenDns(dns, listen) {
  if (dns == null) return false;
  return isLocalListenTarget(parseDnsAddress(dns), listen);
}

function isSingleLocalListenDns(dnsValue, listen) {
  const dnsList = toDnsList(dnsValue);
  return dnsList.length === 1 && isLocalListenDns(dnsList[0], listen);
}

function shouldFilterDns(dns, listen) {
  const value = String(dns ?? "").trim().toLowerCase();
  if (value.length === 0) return false;
  if (value === "system" || value === "system://") return true;
  const target = parseDnsAddress(value);
  if (isLoopbackHost(target.host) || isLocalListenTarget(target, listen)) return true;
  return target.host.length > 0 && (commonDnsIps.has(target.host) || commonDnsKeywords.some(keyword => target.host.includes(keyword)));
}

function collectProxyDomains(proxies) {
  return new Set(proxies.filter(proxy => typeof proxy.server === "string").map(proxy => proxy.server.toLowerCase()).filter(server => !isIpAddress(server)));
}

function buildDnsAndHostsConfig(config, filteredProxies) {
  const originalDnsConfig = config.dns || {};
  const listen = parseListenValue(originalDnsConfig["listen"]);
  const proxyServerNameservers = toDnsList(originalDnsConfig["proxy-server-nameserver"]);
  const policyEntries = Object.entries({
    ...originalDnsConfig["nameserver-policy"],
    ...originalDnsConfig["proxy-server-nameserver-policy"]
  });
  const originalProxyDomains = collectProxyDomains(filteredProxies);
  const isOriginalProxyDomain = createDomainMatcher(originalProxyDomains);
  const shouldRewriteByPsn = proxyServerNameservers.length === 1 && isLocalListenDns(proxyServerNameservers[0], listen);
  const shouldRewriteByPolicy = policyEntries.some(([domain, dns]) => isOriginalProxyDomain(domain) && isSingleLocalListenDns(dns, listen));
  const shouldRewriteByHosts = proxyServerNameservers.length === 0 || shouldRewriteByPsn || shouldRewriteByPolicy;
  const mappedProxies = shouldRewriteByHosts ? applyHostsToProxies(filteredProxies, config.hosts) : filteredProxies;
  const proxyDomains = collectProxyDomains(mappedProxies);
  const matchProxyDomain = createDomainMatcher(proxyDomains);
  const privateDNS = [ ...new Set([ ...normalizeDnsList(originalDnsConfig["nameserver"]), ...normalizeDnsList(proxyServerNameservers) ].filter(dns => !shouldFilterDns(dns, listen))) ];
  const nodeDomainPolicies = {};
  for (const [domain, dns] of policyEntries) {
    if (!matchProxyDomain(domain) || dns == null) continue;
    const dnsList = normalizeDnsList(dns);
    if (dnsList.length === 0 || dnsList.some(item => isLocalListenDns(item, listen))) continue;
    nodeDomainPolicies[domain] = Array.isArray(dns) ? dnsList : dnsList[0];
  }
  if (privateDNS.length > 0) {
    const coveredPatterns = Object.keys(nodeDomainPolicies);
    for (const domain of proxyDomains) {
      if (!coveredPatterns.some(pattern => matchDomainPattern(pattern, domain))) {
        nodeDomainPolicies[domain] = privateDNS;
      }
    }
  }
  const matchedPolicyDomains = Object.keys(nodeDomainPolicies);
  const proxyServerPolicy = proxyDomains.size === matchedPolicyDomains.length && matchedPolicyDomains.every(domain => proxyDomains.has(domain.toLowerCase())) ? simplifyDomainPolicy(nodeDomainPolicies) : nodeDomainPolicies;
  const originalFakeIpFilter = toNonEmptyList(originalDnsConfig["fake-ip-filter"]);
  const proxyFakeIpFilter = originalFakeIpFilter.filter(pattern => matchProxyDomain(pattern));
  const dns = {
    enable: true,
    ipv6: true,
    "use-hosts": true,
    "cache-algorithm": "arc",
    "use-system-hosts": true,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/15",
    "fake-ip-range6": "2001:2::1/48",
    "fake-ip-filter": [ "rule-set:private", "rule-set:fakeip_filter", "rule-set:cn", ...ruleOptionsEnable["FCM"] ? [ "rule-set:googlefcm" ] : [], ...proxyFakeIpFilter ],
    "default-nameserver": defaultDNS,
    "proxy-server-nameserver": proxyServerDNS,
    ...Object.keys(proxyServerPolicy).length > 0 && {
      "proxy-server-nameserver-policy": proxyServerPolicy
    },
    nameserver: foreignDNS,
    "nameserver-policy": {
      "*": "system",
      "rule-set:private": "system",
      ...buildRuleSetDnsPolicy(),
      "rule-set:cn": chinaDNS
    },
    "direct-nameserver": chinaDNS,
    "direct-nameserver-follow-policy": true
  };
  const hosts = {
    "doh.pub": [ "1.12.12.12", "120.53.53.53" ],
    "dns.google": [ "8.8.8.8", "8.8.4.4" ],
    "services.googleapis.cn": "services.googleapis.com"
  };
  return {
    dns: dns,
    hosts: hosts,
    proxies: mappedProxies
  };
}

function main(config) {
  const newConfig = {};
  const filteredProxies = filterAndNormalizeProxies(config);
  const {customProxies: customProxies, customProxyNames: customProxyNames, customGroup: customGroup} = buildCustomizeGroups(filteredProxies);
  const generatedRegionGroups = ruleOptionsEnable.极简国内外分流模式 ? [] : buildRegionGroups(filteredProxies, customProxies);
  const {globalGroup: globalGroup, functionalGroups: functionalGroups, functionalRules: functionalRules, functionalIpRules: functionalIpRules, priorityRules: priorityRules, finalRuleProviders: finalRuleProviders, chainGroup: chainGroup, directGroup: directGroup} = buildFunctionalGroups(filteredProxies, generatedRegionGroups, {
    customProxyNames: customProxyNames,
    customGroup: customGroup
  });
  const {dns: dns, hosts: hosts, proxies: mappedProxies} = buildDnsAndHostsConfig(config, filteredProxies);
  newConfig["dns"] = dns;
  newConfig["hosts"] = hosts;
  const generatedGroupNames = new Set(generatedRegionGroups.map(g => g.name));
  const validRuleTargets = new Set([ ...globalGroup.proxies, "DIRECT", "REJECT", "REJECT-DROP", "PASS" ]);
  const resolvedPrefixRules = prefixRules.map(rule => {
    const parts = rule.split(",");
    const targetIndex = parts[parts.length - 1] === "no-resolve" ? parts.length - 2 : parts.length - 1;
    const target = parts[targetIndex];
    if (validRuleTargets.has(target)) return rule;
    parts[targetIndex] = "默认代理";
    return parts.join(",");
  });
  newConfig["rules"] = [ ...priorityRules, ...resolvedPrefixRules, ...ruleOptionsEnable.屏蔽代理QUIC流量 ? blockForeignQuic : [], ...functionalRules, "RULE-SET,geolocation-!cn,默认代理", "RULE-SET,cn_ip,直连", "RULE-SET,private_ip,DIRECT", ...functionalIpRules, `MATCH,${ruleOptionsEnable.极简国内外分流模式 ? "默认代理" : "漏网之鱼"}`, "NETWORK,UDP,REJECT" ];
  newConfig["mixed-port"] = 7890;
  newConfig["allow-lan"] = false;
  newConfig["ipv6"] = true;
  newConfig["mode"] = "rule";
  newConfig["log-level"] = "warning";
  newConfig["bind-address"] = "*";
  newConfig["unified-delay"] = true;
  newConfig["tcp-concurrent"] = true;
  newConfig["keep-alive-interval"] = 60;
  newConfig["find-process-mode"] = "off";
  newConfig["profile"] = {
    "store-selected": true,
    "store-fake-ip": true
  };
  newConfig["ntp"] = {
    enable: true,
    "write-to-system": false,
    server: "ntp.aliyun.com",
    port: 123,
    interval: 360
  };
  newConfig["tun"] = {
    enable: true,
    "auto-route": true,
    "strict-route": true,
    "auto-detect-interface": true,
    "congestion-controller": "bbr",
    "dns-hijack": [ "any:53", "tcp://any:53" ]
  };
  newConfig["proxies"] = [ ...mappedProxies, ...customProxies, ...directProxies ];
  newConfig["proxy-groups"] = [ globalGroup, ...functionalGroups, ...customGroup ? [ customGroup ] : [], ...chainGroup ? [ chainGroup ] : [], directGroup, ...generatedRegionGroups ];
  newConfig["rule-providers"] = finalRuleProviders;
  return newConfig;
}
