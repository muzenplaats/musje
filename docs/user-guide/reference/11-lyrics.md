# Lyrics（歌詞）

Musje 使用 `lyrics:` 開始一個歌詞區塊。歌詞區塊可以包含歌詞文字（Lyric）以及位置控制指令（LyricControl）。

位置控制指令可以指定歌詞的起始位置，或向前、向後移動歌詞位置。

## 1. Lyrics 語法

```text
Lyrics := 'lyrics:' (Lyric | LyricControl)*

Lyric := (western-word-punct | cjk-letter) '-'?

LyricControl := instruction 'm'? digits

instruction := '@' | '+' | '-'
```

## 2. 歌詞文字（Lyric）

```text
Lyric := (western-word-punct | cjk-letter) '-'?
```

Lyric 可以包含：

- `western-word-punct`：西文字詞及標點。
- `cjk-letter`：中文字元。
- `-`：可選的結尾符號。

## 3. 歌詞位置控制（LyricControl）

```text
LyricControl := instruction 'm'? digits

instruction := '@' | '+' | '-'
```

LyricsControl 提供三種控制指令：

| 指令 | 用途 |
|:---:|---|
| `@` | 指定歌詞位置 |
| `+` | 向後移動指定數量的位置 |
| `-` | 向前移動指定數量的位置 |

### 3.1 指定位置（@）

使用 `@` 指定歌詞開始的位置。

```text
@3
```

表示指定從第 3 個音符位置開始。

### 3.2 向後移動（+）

使用 `+` 向後移動指定數量的位置。

```text
+2
```

表示向後移動 2 個音符位置。

### 3.3 向前移動（-）

使用 `-` 向前移動指定數量的位置。

```text
-1
```

表示向前移動 1 個音符位置。

## 4. 以小節為單位

在控制指令中加入 `m`，即可將位置單位改為 Measure（小節）。

例如：

```text
@m2
```

指定從第 2 小節開始。

```text
+m2
```

向後移動 2 個小節。

```text
-m1
```

向前移動 1 個小節。

### 位置單位整理

| 語法 | 位置單位 |
|---|---|
| `@3` | 指定第 3 個音符位置 |
| `+2` | 向後移動 2 個音符位置 |
| `-1` | 向前移動 1 個音符位置 |
| `@m2` | 指定第 2 小節 |
| `+m2` | 向後移動 2 個小節 |
| `-m1` | 向前移動 1 個小節 |

## 5. 音符位置的計算規則

當沒有使用 `m` 時，歌詞位置以 Note 和 Chord 為計算單位。

| MusicData 類型 | 是否計入位置 |
|---|:---:|
| Note | 是 |
| Chord | 是 |
| Rest | 否 |
| Direction | 否 |

Rest 和 Direction 不會影響歌詞位置的計算。

因此，歌詞位置只依據 Note 和 Chord 計算。

## 6. 實際使用範例

以下範例展示如何使用 LyricsControl 指定歌詞開始的小節，以及在歌詞中移動到後續小節。

```text
lyrics: @m9
花的心藏在蕊中 空把花期都錯過 你的心忘了季節 從不輕易讓人懂
為何不牽我的手
共聽日月唱首歌 +m1 黑夜又白晝 黑夜又白晝 人生為歡有幾何
春去春會來 花謝花會再開
只要你願意 只要你願意 讓夢滑向你心海
+m16
只要你願意 只要你願意 讓夢滑向你心海
```

### 控制指令說明

- `@m9`：從第 9 小節開始配置歌詞。
- `+m1`：向後移動一個小節，接續配置後面的歌詞。
- `+m16`：再向後移動 16 個小節，配置最後一段歌詞。

## 7. 語法總覽

```text
Lyrics := 'lyrics:' (Lyric | LyricControl)*

Lyric := (western-word-punct | cjk-letter) '-'?

LyricControl := instruction 'm'? digits

instruction := '@' | '+' | '-'
```