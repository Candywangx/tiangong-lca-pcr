# 04933 F1–F4 自审与最终修复

共享热能、工业炉天然气及HFC134a原始官方响应与收据已独立重算哈希并交接04934；证据见`shared-native-reverification.json`。全部20个已选唯一流的原生路线、注释、类型、定量参考及共享UUID交集逐一复核，见`all-selected-native-route-audit.json`；润滑油保持石油来源，热能明确常规工业供热；应用示例未误作exclusive。

新增3个互斥条件原子行：非回收化学合成初充、外购回收冷库/冷冻补漏、外购回收初充。原补漏行限非回收外供。外部回收初充没有兼容身份，保持空UUID，不借合成路线或补漏用途。初充未包含于设备供应时按同设备服务及经举证寿命归属；已包含不重复。实物充注、库存及泄漏均保持全量。I来源内部回收不新购；A来源外购回收按实际用途和批号追溯，无重复计入。

三例假设见证均通过，不进入PCR默认量值。双sync字节相同，pcr:check及measurement完整通过，双语42行与规则序列一致。42行中31行已选UUID，11行未验证。逐项行号、全部UUID及最终四文件SHA-256见`author-report.json`、`row-uuid-audit.json`。未改共享/其他PCR或平台，未提交、未跑全库validate。

补充复核04934本轮6df483d5官方直读/receipt：原生为船舶制冷充注的行业平均估算，来源未明工质时用R134a替代，并非通用合格外购再生供应交付身份；因此拒选，不是仅因缺少reclaimed字样。原响应及收据SHA已复核，见shared-native-reverification.json及row-uuid-audit.json；canonical四文件未因此改动。
