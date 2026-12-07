# 84394 R1 修复冻结报告

仅修三行双语（共6段替换）：

- allocation_lifecycle：明确无自动回收、避免生产或替代抵扣；任何此类处理/避免生产/替代声明须独立证据及明示情景。
- validation_scope：双方同时禁止虚构查询完成、用户知识成功。
- cp_index：资源计量（含适用电表）替代狭义电表。

定位双方均1355/1410/1372行。精确diff见repair-round1-exact.diff，初稿四文件保留round1-before/。

正常sync两次exit0、四hash幂等；check exit0，403项/160双语行/0skip/43warnings；diff-check0。三个修改规则均逐字段进入实际投影。原子卡/实际释放、边界、计算、质量、参考、manifest均与修复前完全相同；科学pending与UUID缺口保持。

## 最终SHA-256

- manifest.yaml: `4003da24b8b930fa7f74e8cc4529ddb2dce866894b95f414fc8ec3342167560c`
- pcr.en-US.md: `6f1a17e821076df0064416d2ab775eb20531abdf817fb61c1cfa01eb19bde3b0`
- pcr.zh-CN.md: `f3c22dc218f7ef1619a75a6494431ef6ee410114bf077ef8695a30a5ae61b23d`
- structured.yaml: `a7d49b1218e3650f8419a34f45d05040f442f7123149d98d54ec125c6c2466a6`

四文件已严格冻结，等待主agent仅验收修改项。
