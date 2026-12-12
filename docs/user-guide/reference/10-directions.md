# Directions（音樂指示）

Direction（音樂指示）用來在樂譜中加入力度、文字指示及力度變化等資訊。

Musje 的 Direction 分為三種類型：

- Dynamics：力度記號
- Words：文字指示
- Wedge：力度變化記號

## 1. Direction 語法

```text
Direction  := placement (dynamics | words | wedge)
placement  := '/' | '\'
```

Direction 由兩個部分組成：

| 部分 | 說明 |
|---|---|
| `placement` | 指示在樂譜上的位置 |
| `dynamics` | 力度記號 |
| `words` | 文字指示 |
| `wedge` | 力度變化記號 |

## 2. Placement（位置）

Placement 用來指定音樂指示在樂譜上的位置。

| 符號 | 位置 |
|---|---|
| `/` | 樂譜上方 |
| `\` | 樂譜下方 |

## 3. Dynamics（力度記號）

Dynamics 用來表示音樂演奏的力度。

| 記號 | 名稱 | 意義 |
|---|---|---|
| `pp` | Pianissimo | 很弱 |
| `p` | Piano | 弱 |
| `mp` | Mezzo-piano | 中弱 |
| `mf` | Mezzo-forte | 中強 |
| `f` | Forte | 強 |
| `ff` | Fortissimo | 很強 |
| `fff` | Fortississimo | 極強 |
| `sfz` | Sforzando | 突強 |

## 4. Words（文字指示）

Words 用來表示演奏速度、音樂表情或其他演奏指示。

目前包含：

| 指示 | 意義 |
|---|---|
| `andante` | 行板 |
| `fermata` | 延長記號，表示延長該音符或休止符 |

## 5. Wedge（力度變化）

Wedge 用來表示音樂力度逐漸變化。

| 指示 | 意義 |
|---|---|
| `crescendo` | 漸強 |
| `decrescendo` | 漸弱 |

## 6. 語法總覽

```text
Direction  := placement (dynamics | words | wedge)
placement  := '/' | '\'
```

Direction 的內容可以是力度記號、文字指示或力度變化記號。
