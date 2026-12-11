# PCR 04352：F3原生路线及再生R134a供应修复

只改本PCR四文件及此证据目录；保留原ID、目录、食品子类和跨品牌类别范围、candidate/authored状态。未改共享文件或平台，未commit。

## 原生路线检查

碳酸氢钠4aef原文primary production route、R134a210b原文Conventional chemical synthesis均作为有约束力的条件，不能视为一般未证provider元数据后忽略。原生或合成以外的实际供应要另设具体行及匹配身份。Artemia真实供应须匹配Aquaculture production/养殖孵化；Sludge保留untreated semi-solid处理前状态；Ice须为mechanical industrial production；Pump保留常规工业泵设备生产。旧原始直读与original receipt逐一完整重读、精确SHA核对，原字节未改。

## 外来再生平台核验

3条有界search均fetchfailed，保存全部request/response/receipt/stderr；失败不证明平台不存在。a4facd51本轮实际GET成功，Product/Mass/state100/正式中文“制冷剂 R134a”，只用于冷库/冷冻设备makeup；原文未限定virgin/recovered来源，因此有证外来再生补漏可采用其物理身份，但再生源、grade/purity、supplier reclamation链和实际上游仍须独立验证。不得用于初充或收集的spent/waste。

新增r134a_reclaimed_initial只表达外购合格再生初充产品，空UUID并在manifest精确row_id未验证。同行取得6df候选已独立核原响应/receipt和全文：ship already-charged/in-use、来源未明时假设R134a的行业估计场景，不是通用外购合格再生供给交付接口；不是单凭无reclaimed字样拒选。

## 数量及负荷归属检查

三路互斥：合成S的B_S=I0_S_unembedded×H_pool/H_life+U_S；再生初充RI的B_RI=I0_RI_unembedded×H_pool/H_life；再生补漏RM的B_RM=U_RM。route-specific初始供应已含资本供应方时独立供应量才为零；完整物理I0不变且不乘服务份额。外部unused supply按各自route库存核对，初充不重复进入maintenance，onsite recovered-store transfer不进采购。所有分子只最终除Q一次，实际泄漏继续来自物理回路，不等同供应/分摊量。再生供应的实际reclamation/upstream allocation边界需保留，不假定零负荷或避免原生信用。

独立假设验收算例（仅audit，不写入PCR）：5kg初充、服务10/100、输出10kg→0.05kg/kg；已内含初充→独立供应0但physical5kg且leak0；外来再生补漏2kg/输出10kg→0.2kg/kg，现场回收作为新采购0。结果见evidence/acceptance-witness-results.json。

## 工程检查及冻结

36张原子卡/36协议；16已核行/20空UUID逐row与manifest一致。中英row_id序列一致。pcr:check ok=true、problems=[]、measurement=pass（{'languages': 2, 'inventory_rows': 72, 'performed': 183, 'skipped': 0}），32条缺range等警告保留，不编数。structured由工具生成，二次sync精确字节相同。

全部改动位置、各被选行native字段与原始receipt/hash见route-identity-audit.json；最终四文件SHA见author-response.json。商业养殖及可售终端、参考产品精确UUID、科学与翻译审批hold保持。已冻结等root独立验收。
