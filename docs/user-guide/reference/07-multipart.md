# Multipart（多聲部）

Multipart 用來在同一個 Staff 中表示多個同步演奏的 Layer。

每個 Layer 可以包含 Note、Rest、Chord 或 Direction。不同 Layer 以 `|` 分隔。

## 1. 語法

```text
Multipart := '<<' Layer ('|' Layer)+ '>>'

Layer := (Note | Rest | Chord | Direction)+
```

- `<<`：開始 Multipart。
- `|`：分隔不同的 Layer。
- `>>`：結束 Multipart。

Multipart 至少包含兩個 Layer。

## 2. 基本範例

```text
<<
  1 2 3 4
  |
  5 6 7 1
>>
```

這個 Multipart 包含兩個 Layer：

- 第一個 Layer：`1 2 3 4`
- 第二個 Layer：`5 6 7 1`

兩個 Layer 共同構成同一個 Multipart。

## 3. Layer 的內容

Layer 可以包含以下音樂資料：

- Note（音符）
- Rest（休止符）
- Chord（和弦）
- Direction（演奏指示）

例如：

```text
<<
  1 2 3 4
  |
  0 5 6 7
>>
```

第二個 Layer 以 Rest 開始。

## 4. Layer 的時值

各個 Layer 的總時值不需要相同。Musje 允許不同 Layer 使用不同長度的音樂內容。

例如：

```text
<<
  1 2 3 4
  |
  1 2
>>
```

第一個 Layer 有四個四分音符，第二個 Layer 有兩個四分音符。這種寫法是允許的。

## 5. 語法總覽

```text
Multipart := '<<' Layer ('|' Layer)+ '>>'

Layer := (Note | Rest | Chord | Direction)+
```

