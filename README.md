# Musje 2

![alt musje 123](https://github.com/malcomwu/musje/blob/master/dist/assets/musje123-64x64.jpg) <br>
A music processor for numbered musical notation in sheet music.

## About jianpu

Musje, sparrow in Dutch, is a music processor in jianpu which is a numbered musical notation.
The first numbered musical notation was presented by
Jean-Jacques Rousseau to the French Academy of Sciences in 1742. It
envolved and became popular in some areas of Asia.

There is no clef and no key signature in jianpu, and the rest are similar as the western sheet music.
Jianpu representation is similar as the western sheet music.
The major difference is that jianpu is symbolic and the western one is graphical.
Jianpu is intuitive for singing.
```
 1  2  3  4  5  6  7  1'
do re mi fa sol la si do
```
And more advanced:
```
1  #1  2  #2  3  4 #4  5  #5  6 #6  7 n1'
do di re  ri mi fa fi sol si la li ti do
```
The numbers, 1 2 3 4 5 6 7, are naturally solfège (首調).
In musje these are the same as notes (固定調) which are C D E F G A B, respectively.
In general, The jianpu has a shallower learning curve for the beginners.

## Getting started
Checkout https://muzenplaats.github.io/musje/dist/ for the playground,
or copy the repository and open `./demo.html`

### Tutorial (中文教學)
* [Tutorial 01. 用 Musje 編寫〈小星星〉](https://github.com/muzenplaats/musje/tree/master/docs/user-guide/tutorial/01-twinkle-twinkle.md)
* [Tutorial 02. 為〈小星星〉加入歌詞](https://github.com/muzenplaats/musje/tree/master/docs/user-guide/user-guide/tutorial/02-lyrics.md)
* [Tutorial 03. 為〈小星星〉加入鋼琴伴奏](https://github.com/muzenplaats/musje/tree/master/docs/user-guide/tutorial/03-piano-accompaniment.md)

### Reference (中文使用指南)
https://github.com/muzenplaats/musje/tree/master/docs/user-guide/reference

## Language description

- The grammar of musje 2.0
  (https://github.com/malcomwu/musje/blob/master/grammar.md).
- The musje stylesheet
  (https://github.com/malcomwu/musje/blob/master/stylesheet.md).


## Install
```sh
npm install musje --save
```

## Development
This project was initiated in 2015. Version 1 is experimental, and the current
version is musje 2 (codename: `gezondheid`).

```sh
npm run serve
```

and checkout http://localhost:9000/ for the sample scores.

To use the musje library:

```js
import { parse } from 'musje'
const score = parse(musjeSrc)
score.addStyle(sty1, sty2)
     .addStyle(sty3)
document.body.appendChild(score.render())
score.play()
score.stop()
```

## Technical notes
- Th language is derived from LilyPond, abc, pmx and the MusicTeX family.
- The data model is adapted from the MusicXML 3.0.
- The idea of parsing is based on "Let's Build a Compiler - Jack Crenshaw".
- The flow of layout starts from the ideas of the css box model and stylesheets.
- The rendering uses an `el.js` by-product, affected by "Eloquent JavaScript- Marijn Haverbeke".
  It can be replaced by other libraries or using canvas.
- It uses the musical font of Cadence, LilyPond, and takes some from MuseScore.
- The MIDI.js is used for playing the sheet music.
