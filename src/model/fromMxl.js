import Document from '../utils/XmlDocument'
import { lastItem, arrayToSet } from '../utils/helpers'
import Score from './Score'

import {
  guessTitleAndCreator,
  makePartHead,
  makeAttributes,
  makeBar,
  makeLyric,
  makeArticulations,
  makeTimeModification,
  mergeChord,
  makePitch,
} from './fromMxlHelpers'

const ALTER_TO_ACCIDENTAL = {
  '-2': 'bb', '-1': 'b', '0': 'n', '1': '#', '2': '##'
}
const VALID_TYPES = arrayToSet([
  1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024
])
const DUR_TYPE_CONVERT = {
  maxima: 0.125, long: 0.25, breve: 0.5, whole: 1, half: 2, quarter: 4,
  eighth: 8, '16th': 16, '32nd': 32, '64th': 64, '128th': 128, '256th': 256,
  '512th': 512, '1024th': 1024
}

let divisions


export default function fromMxl(src) {
  const doc = new Document(src)
  const score = { head: { name: 'head' }, body: { name: 'body' } }
  const { head, body } = score
  let partIndex = 0

  doc.root.actContent({
    'movement-title': el => { head.title = el.content },
    identification: el => el.actContent({
      creator: cel => { head[cel.getAttr('type')] = cel.content }
    }),
    credit: el => guessTitleAndCreator(el, head),
    'part-list': el => { body.parts = makePartHead(el) },
    part: el => {
      makePart(el, body.parts[partIndex])
      partIndex++
    }
  })

  // 把小節末的direction放到下小節初
  score.body.parts.forEach(part => {
    part.staves.forEach(staff => {
      staff.cells.forEach((cell, c) => {
        let lastData = cell.data.at(-2)  // 最後一個一定是barline
        if (lastData.name === 'direction') {
          cell.data.splice(-2, 1)
          if (staff.cells[c + 1]) {
            staff.cells[c + 1].data.splice(-2, 0, lastData)
          }
        }
      })
    })
  })

  console.log(score)

  return new Score(score)
}


function makePart(el, part) {
  const makeStaff = () => ({ name: 'staff', cells: [] })
  const makeCell = () => ({ name: 'cell', data: [] })
  const makeStaves = num => {
    const result = []
    for (let i = 0; i < num; i++) result.push(makeStaff())
    return result
  }
  const addMeasureCells = () => {
    part.staves.forEach(staff => staff.cells.push(makeCell()))
  }
  const getMeasureCells = () => {
    return part.staves.map(staff => lastItem(staff.cells))
  }

  let attrs
  let prevPlacement
  let currStaff

  part.staves = [makeStaff()]

  el.actContent({
    measure: cel => {
      addMeasureCells()
      let measureCells = getMeasureCells()
      let prevStaffIndex

      cel.actContent({
        attributes: gcel => {
          attrs = makeAttributes(gcel)
          if (attrs.divisions) {
            divisions = attrs.divisions
          }
          if (attrs.staves > 1) {
            part.staves = makeStaves(attrs.staves)
            addMeasureCells()
            measureCells = getMeasureCells()
          }
          if (attrs.clefs) {
            measureCells.forEach((cell, i) => cell.data.push(attrs.clefs[i]))
          }
          if (attrs.key) {
            measureCells.forEach(cell => cell.data.push(attrs.key))
          }
          if (attrs.time) {
            measureCells.forEach(cell => cell.data.push(attrs.time))
          }
        },

        direction: gcel => {
          let placement = gcel.getAttr('placement')
          if (placement) {
            prevPlacement = placement
          } else {
            placement = prevPlacement
          }

          function makeDirection(dt) {
            return Object.assign({ name: 'direction', placement }, dt)
          }

          gcel.actContent({
            'direction-type': ggcel => ggcel.actContent({
              words: gggcel => {
                measureCells[0].data.push(makeDirection({ words: gggcel.content }))
              },
              wedge: gggcel => {
                measureCells[0].data.push(makeDirection({ wedge: gggcel.getAttr('type') }))
              },
              dynamics: gggcel => {
                let text = gggcel.content[0].elName
                if (text === 'other-dynamics') text = gggcel.content[0].content
                measureCells[0].data.push(makeDirection({ dynamics: text }))
              }
            })
          })
        },

        note: gcel => {
          const note = makeNote(gcel)
          const cell = measureCells[note.staff]
          currStaff = note.staff

          if (note.chord && note.staff === prevStaffIndex && cell.data.length) {
            mergeChord(lastItem(cell.data), note)
          } else {
            cell.data.push(note)
          }
          prevStaffIndex = note.staff
          delete note.staff
        },

        backup: gcel => {
          // console.log(gcel)
        },

        barline: gcel => {
          measureCells.forEach(cell => cell.data.push(makeBar(gcel)))
        }
      })

      measureCells.forEach(cell => {
        cell.data = cell.data.filter(dt => !!dt)  // 不知道為什麼dt會有undefined: 去除
        setCellAccidentals(cell)
        const ldata = cell.data.at(-1)
        if (!ldata || ldata.name !== 'bar') {
          cell.data.push({ name: 'bar', value: '|' })
        }
      })
    }
  })

  return part
}


function setCellAccidentals(cell) {
  const setPitch = pitch => {
    if ('alter' in pitch && pitch.alter !== currAlters[pitch.step]) {
      pitch.accidental = ALTER_TO_ACCIDENTAL[pitch.alter]
      currAltersUpdater[pitch.step] = pitch.alter
    }
  }

  const currAlters = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 }
  let currAltersUpdater

  cell.data.forEach(dt => {
    currAltersUpdater = {}

    switch (dt.name) {
      case 'note':
        setPitch(dt.pitch)
        break
      case 'chord':
        dt.pitches.forEach(setPitch)
        break
      case 'multipart':
        break
    }

    Object.assign(currAlters, currAltersUpdater)
  })
}


function makeNote(el) {
  const note = { name: 'note', duration: { dot: 0 }, staff: 0 }
  const duration = note.duration

  el.actContent({
    rest: () => { 
      note.name = 'rest' 
    },
    chord: () => { 
      note.chord = true 
    },
    pitch: cel => { 
      note.pitch = makePitch(cel) 
    },
    duration: cel => {
      Object.assign(duration, divisionToDuration(cel))
    },
    type: cel => { 
      if (!duration.type) {
        duration.type = DUR_TYPE_CONVERT[cel.content]
      } 
    },
    dot: cel => { 
      duration.dots = (duration.dots || 0) + 1 
    },
    'time-modification': cel => { 
      duration.modification = makeTimeModification(cel) 
    },
    notations: cel => cel.actContent({
      articulations: gcel => { 
        note.articulations = makeArticulations(gcel) 
      },
      slur: gcel => {
        if (gcel.getAttr('type') === 'start') {
          note.beginSlurs = note.beginSlurs || []
          note.beginSlurs.push('(')
        } else if (gcel.getAttr('type') === 'stop') {
          note.endSlurs = note.endSlurs || []
          note.endSlurs.push(')')
        }
      },
      tuplet: gcel => {
        note.tuplet = { type: gcel.getAttr('type') }
      }
    }),
    tie: cel => { 
      if (cel.getAttr('type') === 'start') {
        note.tie = '~'
      }
    },
    lyric: cel => {
      note.lyrics = note.lyrics || []
      note.lyrics.push(makeLyric(cel))
    },
    staff: cel => { 
      note.staff = cel.content - 1 
    },
    voice: cel => { 
      note.voice = cel.content - 1 
    }
  })

  return note
}

function divisionToDuration(el) {
  const quarters = +el.content / divisions
  let type = 4 / quarters

  if (VALID_TYPES[type]) {
    return { type }
  }

  type = type * 1.5
  if (VALID_TYPES[type]) {
    return { type, dot: 1 }
  }

  type = type * 1.75
  if (VALID_TYPES[type]) {
    return { type, dot: 2 }
  }
}
