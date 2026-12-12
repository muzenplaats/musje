# Score Structure（樂譜結構）

Musje 使用簡單的文字語法描述一份樂譜。樂譜可以包含基本資訊，以及一個或多個 Part。每個 Part 又可以包含一個或多個 Staff。

## 1. 樂譜基本資訊

以下資訊可以放在樂譜開頭，全部都是選填的：

```text
title: abc
subtitle: def
composer: ghi
```

| 欄位 | 說明 |
|:---|:---|
| `title:` | 樂曲名稱 |
| `subtitle:` | 樂曲副標題 |
| `composer:` | 作曲者 |

## 2. Part（聲部）

一份樂譜可以包含多個 Part。

使用 `==` 開始一個新的 Part。Part 名稱後面可以附上選填的縮寫：

```text
== part-name (abbr.)
music-data...
```

第一個 Part 的 `==` 可以省略，因此以下兩種寫法都有效：

**省略第一個 Part 的 `==`：**

```text
1 2 3 4
--
5 6 7 1

== part-2
1 2 3 4
```

**明確寫出第一個 Part 的 `==`：**

```text
== part-1
1 2 3 4
--
5 6 7 1

== part-2
1 2 3 4
```

## 3. Staff（譜表）

一個 Part 可以包含多個 Staff。

Part 的第一個 Staff 直接從 Part 標題後面的樂譜內容開始。使用 `--` 分隔同一個 Part 裡的不同 Staff。

```text
== part-1
staff 1 music-data...
--
staff 2 music-data...
--
staff 3 music-data...
```

`--` 是 Staff separator（譜表分隔符）。

## 4. 完整範例

以下範例展示一份包含兩個 Part 的樂譜：

```text
title: abc
subtitle: def
composer: ghi

1 2 3 4
--
5 6 7 1

== part-2
1 2 3 4
```

這份樂譜包含：

- 樂譜基本資訊：title、subtitle、composer。
- 第一個 Part：省略 `==`，包含兩個 Staff。
- 第二個 Part：使用 `==` 開始，包含一個 Staff。

## 5. 語法總覽

```text
title: abc       // optional
subtitle: def    // optional
composer: ghi    // optional

music-data...    // first Part; == can be omitted

--               // Staff separator
music-data...

== part-name (abbr.)
music-data...    // next Part
```

