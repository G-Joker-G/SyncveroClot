# SyncveroClot — 衣服图提示词（给 Gemini / Nano Banana 用）

最小必要：先做 8 张正面图，一件一件对上 8 个产品。不要背面、侧面、杂志大片。
每张单独生成，复制整段英文提示词丢给 Gemini 就行。

> v1 备注：8 张正面图已用站内生图出齐（见 README 里的表，白底 webp，645×1000）。
> 本文件是以后重出 / 补图时的提示词。路径以 catalog 为准：
> `public/media/products/<product-id>/<colorway>-front.webp`，不要用产品名做目录。

## 通用要求（每张都适用）

- 纯白背景，`#FFFFFF`，无阴影、无模特、无衣架、无文字、无 logo
- 正面平铺 / 幽灵模特效果，衣服居中、完整入画，上下左右各留一点白边
- 透明背景 PNG 优先；如果 Nano Banana 出不了透明，就出纯白底，后面用 RailPhotoEditor 去背景
- 尺寸：645px 宽，竖向，衣服占画面高度约 85%
- 风格统一：深色秋冬外套、哑光面料、真实质感、电商产品图，不要插画感、不要过度修图
- 不要改版型，不要加口袋、拉链、帽子等原描述里没有的东西

文件放这里（生成后按这个名字存，webp 或 png 都行，后缀要和 catalog 里的一致）：
`public/media/products/<product-id>/<colorway>-front.webp`

| 产品 | product-id / colorway | 文件 |
| --- | --- | --- |
| Air Cell | heavyweight-tee / bone | `public/media/products/heavyweight-tee/bone-front.webp` |
| Off Terrain | mariner-long-sleeve / ink-stripe | `public/media/products/mariner-long-sleeve/ink-stripe-front.webp` |
| Fault Line | oxford-shirt / pale-blue | `public/media/products/oxford-shirt/pale-blue-front.webp` |
| After Hours | lambswool-cardigan / moss | `public/media/products/lambswool-cardigan/moss-front.webp` |
| Palimpsest | henley / rust | `public/media/products/henley/rust-front.webp` |
| Obelisk | fleece-hoodie / grey-marl | `public/media/products/fleece-hoodie/grey-marl-front.webp` |
| Deep Form | fleece-crew / oat | `public/media/products/fleece-crew/oat-front.webp` |
| Ember | pique-polo / bottle | `public/media/products/pique-polo/bottle-front.webp` |

---

## 1. Air Cell

中文：轻量黑色羽绒夹克，短款，立领，哑光尼龙，胸前一道横向压线。

```
Front view product photo of a lightweight black puffer jacket, short cropped length, stand collar, matte nylon, one horizontal quilted seam across the chest, center front zip, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 2. Off Terrain

中文：深橄榄绿工装夹克，翻领，四个大贴袋，哑光帆布。

```
Front view product photo of a dark olive field jacket, point collar, four large flap patch pockets, matte canvas, center front button closure, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 3. Fault Line

中文：炭灰色羊毛大衣，长款，翻领，腰带，面料有细密斜纹。

```
Front view product photo of a long charcoal wool overcoat, notch lapel, self belt at the waist, fine diagonal twill wool, below-knee length, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 4. After Hours

中文：黑色缎面棒球夹克，罗纹袖口下摆，哑光黑，极简。

```
Front view product photo of a black satin bomber jacket, ribbed cuffs and hem, matte black, minimal, center front zip, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 5. Palimpsest

中文：米白偏灰长款风衣，翻领，双排扣，面料挺括。

```
Front view product photo of a long off-white grey trench coat, wide lapel, double-breasted, structured cotton gabardine, below-knee length, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 6. Obelisk

中文：黑色长款羽绒大衣，立领，齐膝，哑光，极简无多余装饰。

```
Front view product photo of a long black down coat, stand collar, knee length, matte nylon, clean minimal design, concealed front closure, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 7. Deep Form

中文：黑色茧形羊毛大衣，圆领，落肩，大口袋，LOWKEY 视频里那件。

```
Front view product photo of a black cocoon wool coat, round neck, dropped shoulder, oversized silhouette, two large patch pockets, matte wool, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

## 8. Ember

中文：红棕条纹夹克，短款，翻领，条纹是暗红和棕色相间。

```
Front view product photo of a rust brown striped jacket, short length, point collar, muted red and brown horizontal stripes, matte cotton, center front button closure, no model, no hanger, ghost mannequin flat style, centered, fully visible, pure white background #FFFFFF, transparent background PNG, e-commerce product cut-out, realistic fabric texture, no text, no logo, no shadow
```

---

## 后面要补背面 / 侧面时，改这一句就行

正面那句 `Front view product photo of ...` 改成：

- 背面：`Back view product photo of ... , same garment, same colour, same fabric, no model, ghost mannequin flat style, pure white background, transparent background PNG`
- 侧面：`Side view product photo of ... , same garment, same colour, same fabric, no model, ghost mannequin flat style, pure white background, transparent background PNG`

文件（同时要在 `src/catalog/local/media.ts` 和 `products.ts` 里把 back / side 引用加回去，v1 是 front-only）：
- 背面：`public/media/products/<product-id>/<colorway>-back.webp`
- 侧面：`public/media/products/<product-id>/<colorway>-side.webp`

## 生成后怎么传

三种都行：
1. 直接发给我，我放进 `public/media/products/<product-id>/`
2. 走站里产品编辑器的 Front / Back / Side 三个上传位传，传完用 RailPhotoEditor 对齐预览，点 On the rail 挂上去
3. 传到 GitHub 网页端，同路径上传

## 注意

- 8 张正面先出齐再说背面，别一次全做
- 出图后检查：版型对不对、颜色是不是深色、有没有多出文字或模特；不对就同一句提示词重跑一次，不要改描述
